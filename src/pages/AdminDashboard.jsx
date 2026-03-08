import React, { useEffect, useState, useMemo } from 'react';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, LogOut, Activity, UserPlus, Users, Search, AlertCircle, Dumbbell } from 'lucide-react';

export default function AdminDashboard() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    // Form states
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', membership_plan: '1 Month',
        start_date: new Date().toISOString().split('T')[0],
        expiry_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        diet_plan: ''
    });

    useEffect(() => {
        checkAdminAndFetchMembers();
    }, []);

    const checkAdminAndFetchMembers = async () => {
        const user = auth.currentUser;
        if (!user) {
            navigate('/staff-login');
            return;
        }

        // With Firebase, we will rely strictly on the Auth system acting as the admin gatekeeper.
        // The fact that they are logged in via Firebase Auth means they are staff.
        setIsAdmin(true);
        fetchMembers();
    };

    const fetchMembers = async () => {
        try {
            const q = query(collection(db, 'members'), orderBy('createdAt', 'desc'));
            const querySnapshot = await getDocs(q);
            const loadedMembers = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setMembers(loadedMembers);
        } catch (error) {
            console.error("Error fetching members:", error);
        }
        setLoading(false);
    };

    const handleLogout = async () => {
        await signOut(auth);
        navigate('/staff-login');
    };

    const handleSaveMember = async (e) => {
        e.preventDefault();
        setLoading(true);

        const memberPayload = {
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            membershipPlan: formData.membership_plan,
            startDate: formData.start_date,
            expiryDate: formData.expiry_date,
            dietPlan: formData.diet_plan,
            createdAt: new Date().toISOString()
        };

        try {
            if (editingId) {
                // Update existing document
                const memberRef = doc(db, 'members', editingId);
                await updateDoc(memberRef, memberPayload);
            } else {
                // Add new document
                await addDoc(collection(db, 'members'), memberPayload);
            }
        } catch (error) {
            console.error("Error saving member:", error);
            alert("Failed to save member.");
        }

        setEditingId(null);
        setShowForm(false);
        setFormData({
            name: '', email: '', phone: '', membership_plan: '1 Month',
            start_date: new Date().toISOString().split('T')[0],
            expiry_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            diet_plan: ''
        });
        fetchMembers();
    };

    const handleEdit = (m) => {
        setFormData({
            name: m.name || '', email: m.email || '', phone: m.phone || '',
            membership_plan: m.membershipPlan || '1 Month', start_date: m.startDate || '',
            expiry_date: m.expiryDate || '', diet_plan: m.dietPlan || ''
        });
        setEditingId(m.id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (confirm("Are you sure you want to delete this member?")) {
            setLoading(true);
            try {
                await deleteDoc(doc(db, 'members', id));
            } catch (error) {
                console.error("Error deleting member:", error);
            }
            fetchMembers();
        }
    };

    // Calculate Dashboard Metrics
    const metrics = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let active = 0, expiring = 0, expired = 0, expiringMembersList = [];

        members.forEach(m => {
            const expDate = new Date(m.expiryDate);
            expDate.setHours(0, 0, 0, 0);

            const diffTime = expDate - today;
            const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (daysRemaining < 0) {
                expired++;
            } else if (daysRemaining <= 5) {
                expiring++;
                expiringMembersList.push({ ...m, daysRemaining });
            } else {
                active++;
            }
        });

        return { total: members.length, active, expiring, expired, expiringMembersList };
    }, [members]);

    // Filter members for search
    const filteredMembers = members.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.phone && m.phone.includes(searchTerm)) ||
        (m.email && m.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (!isAdmin && loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center"><Activity className="w-8 h-8 text-rose-500 animate-spin" /></div>;

    return (
        <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-32 text-white selection:bg-rose-500/30 font-sans">
            <div className="container mx-auto px-6 md:px-12 xl:px-24 w-full max-w-none">

                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 border-b border-white/20 pb-8 relative z-10">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-tighter leading-none mb-4">
                            SYSTEM <br className="hidden md:block" /> <span className="text-rose-500">OPERATIONS.</span>
                        </h1>
                        <p className="text-neutral-500 font-bold uppercase tracking-widest text-xs flex items-center gap-3">
                            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse"></span>
                            Gym Manager Portal
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => { setShowForm(!showForm); setEditingId(null); }}
                            className="group relative"
                        >
                            <span className="absolute inset-0 bg-white transition-transform duration-500 ease-out group-hover:scale-105" />
                            <span className="relative flex items-center gap-2 px-8 py-4 text-[#0a0a0a] font-bold uppercase tracking-widest text-xs cursor-pointer">
                                <UserPlus className="w-4 h-4" /> Add Personnel
                            </span>
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-6 py-4 border border-white/20 hover:bg-white text-neutral-300 hover:text-[#0a0a0a] font-bold uppercase tracking-widest text-xs transition-colors cursor-pointer"
                        >
                            <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                    </div>
                </header>

                {/* Summary Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-20">
                    <div className="flex flex-col gap-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Total Force</span>
                        <span className="text-5xl md:text-6xl font-black font-heading tracking-tighter text-white">{metrics.total}</span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-emerald-500"></span> Active</span>
                        <span className="text-5xl md:text-6xl font-black font-heading tracking-tighter text-white">{metrics.active}</span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500"></span> Expiring</span>
                        <span className="text-5xl md:text-6xl font-black font-heading tracking-tighter text-white">{metrics.expiring}</span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-rose-500"></span> Expired</span>
                        <span className="text-5xl md:text-6xl font-black font-heading tracking-tighter text-white">{metrics.expired}</span>
                    </div>
                </div>

                {/* Expiring Alert Box */}
                {metrics.expiringMembersList.length > 0 && (
                    <div className="border border-amber-500/30 p-8 mb-20 flex flex-col xl:flex-row gap-8 items-start xl:items-center justify-between relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
                        <div className="flex items-start gap-6">
                            <AlertCircle className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                            <div>
                                <h3 className="text-amber-500 text-xl font-bold font-heading uppercase tracking-widest mb-2">Priority Action Required</h3>
                                <p className="text-sm font-medium text-amber-500/70">The following personnel have 5 or fewer days remaining.</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {metrics.expiringMembersList.map(m => (
                                <span key={m.id} className="text-amber-400 text-xs px-4 py-2 border border-amber-500/20 font-bold tracking-widest uppercase">
                                    {m.name} <span className="opacity-50">[{m.daysRemaining}D]</span>
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Optional Form */}
                {showForm && (
                    <div className="border-t border-b border-white/20 py-16 mb-20 animate-in fade-in slide-in-from-top-4 duration-500">
                        <h2 className="text-2xl font-black font-heading uppercase tracking-tighter mb-12 flex items-center gap-4">
                            <span className="text-rose-500">/</span> {editingId ? 'Modify Record' : 'Initialize Record'}
                        </h2>

                        <form onSubmit={handleSaveMember} className="grid md:grid-cols-2 gap-x-16 gap-y-12">
                            <div className="relative group">
                                <label className="block text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">Full Name</label>
                                <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full bg-transparent border-b border-white/20 pb-4 text-2xl font-black font-heading focus:outline-none focus:border-rose-500 transition-colors placeholder:text-white/10" placeholder="JANE DOE" />
                            </div>
                            <div className="relative group">
                                <label className="block text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">Email Address</label>
                                <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} className="w-full bg-transparent border-b border-white/20 pb-4 text-2xl font-black font-heading focus:outline-none focus:border-rose-500 transition-colors placeholder:text-white/10" placeholder="jane@example.com" />
                            </div>
                            <div className="relative group">
                                <label className="block text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">Direct Line</label>
                                <input required type="text" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full bg-transparent border-b border-white/20 pb-4 text-xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors placeholder:text-white/10" placeholder="Required" />
                            </div>
                            <div className="relative group">
                                <label className="block text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">Duration</label>
                                <select value={formData.membership_plan} onChange={e => setFormData({ ...formData, membership_plan: e.target.value })} className="w-full bg-transparent border-b border-white/20 pb-4 text-xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors appearance-none cursor-pointer">
                                    <option value="1 Month" className="bg-[#0a0a0a]">1 Month</option>
                                    <option value="3 Months" className="bg-[#0a0a0a]">3 Months</option>
                                    <option value="6 Months" className="bg-[#0a0a0a]">6 Months</option>
                                    <option value="1 Year" className="bg-[#0a0a0a]">1 Year</option>
                                </select>
                            </div>
                            <div className="relative group">
                                <label className="block text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">Start Sequence</label>
                                <input required type="date" value={formData.start_date} onChange={e => setFormData({ ...formData, start_date: e.target.value })} className="w-full bg-transparent border-b border-white/20 pb-4 text-xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors [color-scheme:dark] uppercase" />
                            </div>
                            <div className="relative group">
                                <label className="block text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">End Sequence</label>
                                <input required type="date" value={formData.expiry_date} onChange={e => setFormData({ ...formData, expiry_date: e.target.value })} className="w-full bg-transparent border-b border-white/20 pb-4 text-xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors [color-scheme:dark] uppercase" />
                            </div>
                            <div className="relative group md:col-span-2">
                                <label className="block text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">Protocol Notes</label>
                                <textarea rows="2" value={formData.diet_plan} onChange={e => setFormData({ ...formData, diet_plan: e.target.value })} className="w-full bg-transparent border-b border-white/20 pb-4 text-xl font-bold font-heading focus:outline-none focus:border-rose-500 transition-colors resize-none placeholder:text-white/10" placeholder="DIET OR TRAINING SPECIFICS"></textarea>
                            </div>

                            <div className="md:col-span-2 flex justify-end gap-6 pt-4">
                                <button type="button" onClick={() => setShowForm(false)} className="px-10 py-5 font-bold uppercase tracking-widest text-xs border border-white/20 hover:bg-white/10 transition-colors cursor-pointer">Abort</button>
                                <button type="submit" disabled={loading} className="px-10 py-5 bg-rose-600 hover:bg-rose-500 font-bold uppercase tracking-widest text-xs transition-colors text-white cursor-pointer">{loading ? 'Processing...' : 'Commit Record'}</button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Directory */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
                    <h3 className="text-3xl font-black text-white uppercase font-heading tracking-tighter">
                        <span className="text-rose-500">/</span> Directory
                    </h3>
                    <div className="relative w-full md:w-96">
                        <label className="text-xs font-bold tracking-widest uppercase text-neutral-500 mb-4 block">Locate Record</label>
                        <div className="relative">
                            <Search className="w-5 h-5 absolute left-0 top-1/2 -translate-y-1/2 text-neutral-500" />
                            <input
                                type="text"
                                placeholder="SEARCH QUERY..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-transparent border-b border-white/20 pl-8 pr-4 py-3 text-xl font-bold font-heading uppercase tracking-widest focus:border-rose-500 outline-none transition-colors placeholder:text-neutral-700"
                            />
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto pb-12">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-neutral-500 text-xs uppercase tracking-widest font-bold border-b-2 border-white/20">
                                <th className="pb-6 pr-6">Identity</th>
                                <th className="pb-6 px-6">Tier</th>
                                <th className="pb-6 px-6">Lifecycle</th>
                                <th className="pb-6 px-6 text-center">State</th>
                                <th className="pb-6 pl-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm border-b border-white/20">
                            {filteredMembers.map(m => {
                                const today = new Date();
                                today.setHours(0, 0, 0, 0);
                                const expDate = new Date(m.expiryDate);
                                expDate.setHours(0, 0, 0, 0);

                                const diffTime = expDate - today;
                                const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                                let statusColor = "text-emerald-500 border-emerald-500/30";
                                let statusText = "Active";
                                let dotColor = "bg-emerald-500";

                                if (days < 0) {
                                    statusColor = "text-rose-500 border-rose-500/30";
                                    statusText = "Terminated";
                                    dotColor = "bg-rose-500";
                                } else if (days <= 5) {
                                    statusColor = "text-amber-500 border-amber-500/30";
                                    statusText = `Exp: ${days}D`;
                                    dotColor = "bg-amber-500";
                                }

                                return (
                                    <tr key={m.id} className="hover:bg-white/5 transition-colors group border-b border-white/10 last:border-0">
                                        <td className="py-8 pr-6">
                                            <div className="font-black font-heading text-xl uppercase tracking-wider text-white mb-2">{m.name}</div>
                                            <div className="flex flex-col gap-1">
                                                <div className="text-xs font-bold font-mono text-neutral-500"><span className="text-neutral-600 mr-2">PH:</span>{m.phone}</div>
                                                <div className="text-xs font-bold font-mono text-neutral-500"><span className="text-neutral-600 mr-2">ID:</span>{m.email}</div>
                                            </div>
                                        </td>
                                        <td className="py-8 px-6 font-bold uppercase tracking-widest text-neutral-400">{m.membershipPlan}</td>
                                        <td className="py-8 px-6 text-xs text-neutral-400 whitespace-nowrap font-bold uppercase tracking-widest">
                                            <span className="block mb-2"><span className="text-neutral-600 mr-2">IN:</span> {new Date(m.startDate).toLocaleDateString()}</span>
                                            <span className="block"><span className="text-neutral-600 mr-2">OUT:</span> {new Date(m.expiryDate).toLocaleDateString()}</span>
                                        </td>
                                        <td className="py-8 px-6 text-center">
                                            <span className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border border-dashed flex items-center justify-center gap-2 max-w-max mx-auto ${statusColor}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span> {statusText}
                                            </span>
                                        </td>
                                        <td className="py-8 pl-6 text-right">
                                            <div className="flex justify-end gap-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => handleEdit(m)} className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-white transition-colors cursor-pointer">Modify</button>
                                                <button onClick={() => handleDelete(m.id)} className="text-xs font-bold uppercase tracking-widest text-rose-500 hover:text-rose-400 transition-colors cursor-pointer">Purge</button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                            {filteredMembers.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="5" className="text-center py-24 text-neutral-500">
                                        <div className="flex flex-col items-center justify-center">
                                            <h3 className="text-4xl font-black font-heading uppercase text-neutral-800 tracking-tighter mb-4">Void</h3>
                                            <p className="text-xs font-bold uppercase tracking-widest">No matching records found.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
}
