import { useState, useEffect, useRef } from 'react';
import { X, Upload, Edit2, Save, LogOut, Lock, Image } from 'lucide-react';
import { useAuth } from '../../auth/AuthContext';

const API_URL = 'https://bootfete2k26.tech/api';

// Default events for when API is not available
const defaultEvents = [
    { _id: '1', originalName: 'AdZap', themeName: 'AdXpress', description: 'Unleash your creativity and craft compelling advertisements that capture attention.', backgroundImage: null },
    { _id: '2', originalName: 'Debugging', themeName: 'ErrorFlux', description: 'Navigate through the quantum realm of code to hunt and eliminate bugs.', backgroundImage: null },
    { _id: '3', originalName: 'Connections', themeName: 'EntangleX', description: 'Experience the thrill of quantum entanglement as you connect dots and ideas.', backgroundImage: null },
    { _id: '4', originalName: 'Web Design', themeName: 'Q-Interface', description: 'Design futuristic quantum-inspired user interfaces.', backgroundImage: null },
    { _id: '5', originalName: 'Paper Presentation', themeName: 'Quanta Talks', description: 'Present your groundbreaking ideas and research.', backgroundImage: null },
    { _id: '6', originalName: 'Quiz', themeName: 'WaveX', description: 'Ride the probability wave of knowledge!', backgroundImage: null },
    { _id: '7', originalName: 'Meme Creation', themeName: 'Quanta Paradox', description: 'Where humor meets quantum mechanics.', backgroundImage: null },
    { _id: '8', originalName: 'IT Manager', themeName: 'Heisenberg', description: 'Apply the uncertainty principle to management!', backgroundImage: null }
];

const Admin = () => {
    const { isAdmin, login, logout } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [events, setEvents] = useState([]);
    const [editingEvent, setEditingEvent] = useState(null);
    const [loading, setLoading] = useState(false);
    const [saveStatus, setSaveStatus] = useState('');
    const fileInputRef = useRef(null);

    // Fetch events when authenticated
    useEffect(() => {
        if (isAdmin) {
            fetchEvents();
        }
    }, [isAdmin]);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/events`);
            if (response.ok) {
                const data = await response.json();
                setEvents(data.length > 0 ? data : defaultEvents);
            } else {
                setEvents(defaultEvents);
            }
        } catch (error) {
            console.log('Using default events');
            setEvents(defaultEvents);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const result = login(email, password);
        if (result.success) {
            setError('');
            setEmail('');
            setPassword('');
        } else {
            setError(result.error);
        }
    };

    const handleLogout = () => {
        logout();
    };

    const handleEditClick = (event) => {
        setEditingEvent({ ...event });
    };

    const handleEditChange = (field, value) => {
        setEditingEvent(prev => ({ ...prev, [field]: value }));
    };

    const handleSaveEvent = async () => {
        if (!editingEvent) return;

        setSaveStatus('saving');
        try {
            const response = await fetch(`${API_URL}/events/${editingEvent._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editingEvent)
            });

            if (response.ok) {
                const updatedEvent = await response.json();
                setEvents(prev => prev.map(e => e._id === updatedEvent._id ? updatedEvent : e));
                setSaveStatus('saved');
                setTimeout(() => {
                    setEditingEvent(null);
                    setSaveStatus('');
                }, 1000);
            } else {
                // If API fails, update locally
                setEvents(prev => prev.map(e => e._id === editingEvent._id ? editingEvent : e));
                setSaveStatus('saved');
                setTimeout(() => {
                    setEditingEvent(null);
                    setSaveStatus('');
                }, 1000);
            }
        } catch (error) {
            // Update locally if API is not available
            setEvents(prev => prev.map(e => e._id === editingEvent._id ? editingEvent : e));
            setSaveStatus('saved');
            setTimeout(() => {
                setEditingEvent(null);
                setSaveStatus('');
            }, 1000);
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file || !editingEvent) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }

        // Convert to base64 for preview and storage
        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64 = reader.result;
            handleEditChange('backgroundImage', base64);

            // Try to upload to server
            try {
                const formData = new FormData();
                formData.append('image', file);

                const response = await fetch(`${API_URL}/events/${editingEvent._id}/background`, {
                    method: 'POST',
                    body: formData
                });

                if (response.ok) {
                    const data = await response.json();
                    handleEditChange('backgroundImage', data.backgroundImage);
                }
            } catch (error) {
                console.log('Using local base64 image');
            }
        };
        reader.readAsDataURL(file);
    };

    const handleRemoveImage = () => {
        handleEditChange('backgroundImage', null);
    };

    // Login Form
    if (!isAdmin) {
        return (
            <div className="admin-page">
                <div className="admin-login">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
                        <Lock size={48} color="var(--accent-primary)" style={{ marginBottom: 'var(--space-4)' }} />
                        <h1 className="admin-login__title">Admin Access</h1>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-input"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter admin email"
                                autoFocus
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter admin password"
                            />
                            {error && <p className="form-error">{error}</p>}
                        </div>
                        <button type="submit" className="btn btn-quantum" style={{ width: '100%' }}>
                            Login
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // Admin Dashboard
    return (
        <div className="admin-page">
            <header className="admin-header">
                <h1 className="admin-header__title">Event Management</h1>
                <button className="btn btn-ghost" onClick={handleLogout}>
                    <LogOut size={18} />
                    Logout
                </button>
            </header>

            {loading ? (
                <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
                    <p className="animate-pulse" style={{ color: 'var(--accent-primary)', fontFamily: 'var(--font-display)' }}>
                        Loading events...
                    </p>
                </div>
            ) : (
                <div className="admin-events">
                    {events.map((event) => (
                        <div key={event._id} className="admin-event-card">
                            <div
                                className="admin-event-card__image"
                                style={{
                                    backgroundImage: event.backgroundImage ? `url(${event.backgroundImage})` : 'none',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                {!event.backgroundImage && (
                                    <Image size={40} color="var(--text-muted)" />
                                )}
                            </div>
                            <div className="admin-event-card__content">
                                <h3 className="admin-event-card__title">{event.themeName}</h3>
                                <p className="admin-event-card__subtitle">{event.originalName}</p>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>
                                    {event.description}
                                </p>
                                <div className="admin-event-card__actions">
                                    <button
                                        className="btn btn-quantum btn-sm"
                                        onClick={() => handleEditClick(event)}
                                    >
                                        <Edit2 size={14} />
                                        Edit
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Edit Modal */}
            {editingEvent && (
                <div className="modal-overlay" onClick={() => setEditingEvent(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal__header">
                            <h2 className="modal__title">Edit Event</h2>
                            <button className="modal__close" onClick={() => setEditingEvent(null)}>
                                <X size={24} />
                            </button>
                        </div>

                        <div className="modal__body">
                            <div className="form-group">
                                <label className="form-label">Theme Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={editingEvent.themeName}
                                    onChange={(e) => handleEditChange('themeName', e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Original Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={editingEvent.originalName}
                                    onChange={(e) => handleEditChange('originalName', e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Short Description</label>
                                <textarea
                                    className="form-input form-textarea"
                                    value={editingEvent.description}
                                    onChange={(e) => handleEditChange('description', e.target.value)}
                                    rows={2}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Full Description</label>
                                <textarea
                                    className="form-input form-textarea"
                                    value={editingEvent.fullDescription || ''}
                                    onChange={(e) => handleEditChange('fullDescription', e.target.value)}
                                    rows={4}
                                    placeholder="Enter detailed event description..."
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-4)' }}>
                                <div className="form-group">
                                    <label className="form-label">Team Size</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={editingEvent.teamSize || ''}
                                        onChange={(e) => handleEditChange('teamSize', e.target.value)}
                                        placeholder="e.g., 1-2"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Date</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={editingEvent.date || ''}
                                        onChange={(e) => handleEditChange('date', e.target.value)}
                                        placeholder="e.g., 06-Jan-2026"
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Venue</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={editingEvent.venue || ''}
                                        onChange={(e) => handleEditChange('venue', e.target.value)}
                                        placeholder="e.g., Main Hall"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Rules & Regulations (one per line)</label>
                                <textarea
                                    className="form-input form-textarea"
                                    value={editingEvent.rules ? editingEvent.rules.join('\n') : ''}
                                    onChange={(e) => handleEditChange('rules', e.target.value.split('\n').filter(r => r.trim()))}
                                    rows={4}
                                    placeholder="Enter each rule on a new line..."
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Background Image</label>
                                {editingEvent.backgroundImage ? (
                                    <div style={{ position: 'relative' }}>
                                        <img
                                            src={editingEvent.backgroundImage}
                                            alt="Background preview"
                                            style={{
                                                width: '100%',
                                                height: '150px',
                                                objectFit: 'cover',
                                                borderRadius: 'var(--radius-md)',
                                                marginBottom: 'var(--space-3)'
                                            }}
                                        />
                                        <button
                                            className="btn btn-ghost btn-sm"
                                            onClick={handleRemoveImage}
                                            style={{ marginRight: 'var(--space-2)' }}
                                        >
                                            Remove
                                        </button>
                                        <button
                                            className="btn btn-ghost btn-sm"
                                            onClick={() => fileInputRef.current?.click()}
                                        >
                                            Change
                                        </button>
                                    </div>
                                ) : (
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        style={{
                                            border: '2px dashed var(--accent-tertiary)',
                                            borderRadius: 'var(--radius-md)',
                                            padding: 'var(--space-8)',
                                            textAlign: 'center',
                                            cursor: 'pointer',
                                            transition: 'all var(--transition-base)'
                                        }}
                                        onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
                                        onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--accent-tertiary)'}
                                    >
                                        <Upload size={32} color="var(--accent-primary)" style={{ marginBottom: 'var(--space-2)' }} />
                                        <p style={{ color: 'var(--text-secondary)' }}>Click to upload image</p>
                                    </div>
                                )}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    style={{ display: 'none' }}
                                />
                            </div>
                        </div>

                        <div className="modal__footer">
                            <button
                                className="btn btn-ghost"
                                onClick={() => setEditingEvent(null)}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn btn-quantum"
                                onClick={handleSaveEvent}
                                disabled={saveStatus === 'saving'}
                            >
                                <Save size={16} />
                                {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved!' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
