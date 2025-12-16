import React, { useState } from 'react';
import { Plus, Edit2, Trash2, FileText, TrendingUp, Sparkles } from 'lucide-react';

// 🎨 CONFIGURACIÓN DE ESTILOS Y FUENTES
const GOOGLE_FONTS_LINK =
  'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;600;700&family=Poppins:wght@300;400;500;600&display=swap';

// 🟢 COMPONENTE POST CARD
const PostCard = ({ post, role, onEdit, onDelete }) => (
  <div style={{
    background: 'white',
    borderRadius: '20px',
    padding: '20px',
    boxShadow: '0 4px 20px rgba(200, 100, 140, 0.2)',
    marginBottom: '20px',
  }}>
    <h3 style={{ color: '#b3477a', marginBottom: '10px' }}>{post.title}</h3>
    <p>{post.content}</p>
    <small style={{ color: '#999' }}>Autor: {post.author} | Fecha: {post.date} | Estado: {post.status}</small>
    <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
      {(role === 'admin' || role === 'editor') && (
        <button onClick={() => onEdit(post)} style={{ cursor: 'pointer', color: '#b3477a' }}>
          <Edit2 size={16} /> Editar
        </button>
      )}
      {role === 'admin' && (
        <button
          onClick={() => {
            if (window.confirm('¿Seguro quieres eliminar esta publicación?')) onDelete(post.id);
          }}
          style={{ cursor: 'pointer', color: '#ff1a54' }}
        >
          <Trash2 size={16} /> Eliminar
        </button>
      )}
    </div>
  </div>
);

// 🟢 COMPONENTE FORMULARIO POST
const PostForm = ({ post, setPost, onSave, role }) => (
  <div style={{
    background: '#fff0f8',
    padding: '20px',
    borderRadius: '20px',
    marginBottom: '20px'
  }}>
    <h3 style={{ color: '#b3477a' }}>{post.id ? 'Editar Publicación' : 'Nueva Publicación'}</h3>
    <input
      type="text"
      placeholder="Título"
      value={post.title}
      onChange={(e) => setPost({ ...post, title: e.target.value })}
      style={{ width: '100%', padding: '8px', marginBottom: '10px', borderRadius: '8px' }}
    />
    <textarea
      placeholder="Contenido"
      value={post.content}
      onChange={(e) => setPost({ ...post, content: e.target.value })}
      style={{ width: '100%', padding: '8px', marginBottom: '10px', borderRadius: '8px', minHeight: '80px' }}
    />
    <select
      value={post.status}
      onChange={(e) => setPost({ ...post, status: e.target.value })}
      style={{ padding: '8px', borderRadius: '8px', marginBottom: '10px' }}
    >
      <option value="publicado">Publicado</option>
      <option value="borrador">Borrador</option>
    </select>
    {(role === 'admin' || role === 'editor') && (
      <button onClick={onSave} style={{
        background: '#b3477a',
        color: 'white',
        padding: '10px 20px',
        borderRadius: '12px',
        cursor: 'pointer'
      }}>
        {post.id ? 'Guardar Cambios' : 'Agregar Publicación'}
      </button>
    )}
  </div>
);

const DashboardElegante = () => {
  // ESTADOS
  const [currentRole, setCurrentRole] = useState('admin');
  const [posts, setPosts] = useState([
    { id: 1, title: 'Estrategia de Contenido 2025', content: 'Plan completo para redes sociales', author: 'María García', date: '2025-11-10', status: 'publicado' },
    { id: 2, title: 'Diseño de Marca Personal', content: 'Guía de colores y tipografías', author: 'Ana López', date: '2025-11-11', status: 'borrador' },
    { id: 3, title: 'Análisis de Audiencia', content: 'Datos demográficos y comportamiento', author: 'María García', date: '2025-11-12', status: 'publicado' }
  ]);
  const [showPitch, setShowPitch] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [newPost, setNewPost] = useState({ title: '', content: '', status: 'borrador' });
  const [pitchText, setPitchText] = useState('Pink Beauty: resalta tu esencia, brilla con tu estilo.');

  // FUNCIONES
  const switchRole = (role) => {
    setCurrentRole(role);
    setShowPitch(false);
    setEditingPost(null);
  };

  const savePost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return alert('Completa todos los campos');

    if (editingPost) {
      setPosts(posts.map(p => (p.id === editingPost.id ? { ...editingPost, ...newPost } : p)));
      setEditingPost(null);
    } else {
      const post = {
        id: Date.now(),
        ...newPost,
        author: currentRole === 'admin' ? 'María García' : 'Ana López',
        date: new Date().toISOString().split('T')[0]
      };
      setPosts([post, ...posts]);
    }
    setNewPost({ title: '', content: '', status: 'borrador' });
  };

  const editPost = (post) => {
    setEditingPost(post);
    setNewPost(post);
  };

  const deletePost = (id) => setPosts(posts.filter(p => p.id !== id));

  // ESTADÍSTICAS
  const stats = {
    total: posts.length,
    publicados: posts.filter(p => p.status === 'publicado').length,
    borradores: posts.filter(p => p.status === 'borrador').length
  };

  return (
    <>
      <style>{`
        @import url('${GOOGLE_FONTS_LINK}');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Poppins', sans-serif; background: linear-gradient(135deg, #ffd1e0 0%, #ff9aba 100%); min-height: 100vh; }
        .cursive { font-family: 'Dancing Script', cursive; }
        .app-container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { background: white; border-radius: 24px; padding: 20px 30px; box-shadow: 0 8px 32px rgba(179, 71, 122, 0.3); margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
        .header-title { font-size: 2.5rem; font-weight: 700; background: linear-gradient(135deg, #b3477a 0%, #ff6b9d 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .role-selector { display: flex; gap: 10px; align-items: center; }
        .role-btn { padding: 8px 16px; border: 2px solid #ff6b9d; background: white; color: #b3477a; border-radius: 12px; cursor: pointer; font-weight: 500; }
        .role-btn.active { background: linear-gradient(135deg, #b3477a 0%, #ff6b9d 100%); color: white; border-color: #b3477a; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px; }
        .stat-card { background: white; border-radius: 20px; padding: 20px; box-shadow: 0 4px 20px rgba(179, 71, 122, 0.2); text-align: center; }
        .stat-number { font-size: 2rem; color: #b3477a; font-weight: bold; }
      `}</style>

      <div className="app-container">
        <div className="header">
          <h1 className="header-title cursive">Pink Beauty Dashboard</h1>
          <div className="role-selector">
            <span style={{ color: '#999', fontWeight: 500 }}>👤 Rol:</span>
            {['admin','editor','visitante'].map(role => (
              <button key={role} className={`role-btn ${currentRole === role ? 'active' : ''}`} onClick={() => switchRole(role)}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <FileText size={26} color="#b3477a" />
            <div className="stat-number">{stats.total}</div>
            <p>Total Publicaciones</p>
          </div>
          <div className="stat-card">
            <TrendingUp size={26} color="#b3477a" />
            <div className="stat-number">{stats.publicados}</div>
            <p>Publicadas</p>
          </div>
          <div className="stat-card">
            <Edit2 size={26} color="#b3477a" />
            <div className="stat-number">{stats.borradores}</div>
            <p>Borradores</p>
          </div>
        </div>

        {(currentRole !== 'visitante') && (
          <PostForm
            post={newPost}
            setPost={setNewPost}
            onSave={savePost}
            role={currentRole}
          />
        )}

        {posts.map(post => (
          <PostCard key={post.id} post={post} role={currentRole} onEdit={editPost} onDelete={deletePost} />
        ))}

        <button
          className="role-btn active"
          style={{ width: '100%', marginTop: '20px' }}
          onClick={() => setShowPitch(!showPitch)}
        >
          <Sparkles size={20} /> {showPitch ? 'Ocultar Pitch' : 'Ver Pitch Profesional'}
        </button>

        {showPitch && (
          <div style={{ background: '#fff0f8', padding: '30px', borderRadius: '20px', textAlign: 'center', marginTop: '20px' }}>
            <Sparkles size={40} color="#b3477a" />
            <h2 className="cursive" style={{ color: '#b3477a' }}>Pink Beauty nace para acompañarte a descubrir tu verdadera esencia.
Creamos un espacio cálido y femenino donde puedes expresarte con libertad.
Cada detalle inspira confianza, autenticidad y amor propio.
Aquí tu estilo brilla con luz propia.</h2>
            <textarea
              value={pitchText}
              onChange={(e) => setPitchText(e.target.value)}
              style={{ width: '80%', height: '80px', marginTop: '10px', borderRadius: '12px', padding: '10px' }}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default DashboardElegante;
