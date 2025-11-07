import React, { useState } from "react";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("profile");
  const [profileImage, setProfileImage] = useState(null);
  const [documents, setDocuments] = useState([
    { id: 1, name: "Carte d'identité", status: "verified", uploadDate: "2024-01-15", type: "ID" },
    { id: 2, name: "Justificatif de domicile", status: "pending", uploadDate: "2024-01-20", type: "Address" },
  ]);

  const [userData, setUserData] = useState({
    firstName: "nidhal",
    lastName: "ladhibi",
    email: "nidhal.ladhibi@example.com",
    phone: "+216 20 123 456",
    dateOfBirth: "1990-05-15",
    address: "Avenue Habib Bourguiba",
    city: "Tunis",
    postalCode: "1000",
    country: "Tunisie",
  });

  const tabs = [
    { id: "profile", label: "Profil", icon: "👤" },
    { id: "personal", label: "Informations", icon: "📋" },
    { id: "documents", label: "Documents", icon: "📄" },
    { id: "security", label: "Sécurité", icon: "🔒" },
    { id: "legal", label: "Documents Légaux", icon: "⚖️" },
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDocumentUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newDoc = {
        id: documents.length + 1,
        name: file.name,
        status: "pending",
        uploadDate: new Date().toISOString().split('T')[0],
        type: "Other"
      };
      setDocuments([...documents, newDoc]);
    }
  };

  const handleInputChange = (field, value) => {
    setUserData({ ...userData, [field]: value });
  };

  const getStatusColor = (status) => {
    return status === "verified" ? "#10b981" : status === "pending" ? "#f59e0b" : "#ef4444";
  };

  const getStatusText = (status) => {
    return status === "verified" ? "Vérifié" : status === "pending" ? "En attente" : "Rejeté";
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.pageTitle}>Mon Profil</h1>
          <p style={styles.pageSubtitle}>Gérez vos informations personnelles et documents</p>
        </div>
        <button style={styles.saveButton}>
          💾 Enregistrer les modifications
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Sidebar Navigation */}
        <div style={styles.sidebar}>
          <nav style={styles.nav}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                style={{
                  ...styles.navButton,
                  ...(activeTab === tab.id && styles.navButtonActive)
                }}
                onClick={() => setActiveTab(tab.id)}
              >
                <span style={styles.navIcon}>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content Area */}
        <div style={styles.content}>
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Photo de Profil</h2>
              </div>

              <div style={styles.profileCard}>
                <div style={styles.profileImageSection}>
                  <div style={styles.avatarLarge}>
                    {profileImage ? (
                      <img src={profileImage} alt="Profile" style={styles.profileImg} />
                    ) : (
                      <span style={styles.avatarText}>
                        {userData.firstName[0]}{userData.lastName[0]}
                      </span>
                    )}
                  </div>
                  <div style={styles.profileImageInfo}>
                    <h3 style={styles.userName}>{userData.firstName} {userData.lastName}</h3>
                    <p style={styles.userEmail}>{userData.email}</p>
                    <div style={styles.uploadButtons}>
                      <label style={styles.uploadButton}>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          style={styles.fileInput}
                        />
                        📷 Changer la photo
                      </label>
                      {profileImage && (
                        <button 
                          style={styles.deleteButton}
                          onClick={() => setProfileImage(null)}
                        >
                          🗑️ Supprimer
                        </button>
                      )}
                    </div>
                    <p style={styles.helpText}>
                      Format JPG, PNG ou GIF. Taille maximale 5 MB
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Personal Information Tab */}
          {activeTab === "personal" && (
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Informations Personnelles</h2>
              </div>

              <div style={styles.formCard}>
                <div style={styles.formGrid}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Prénom</label>
                    <input
                      type="text"
                      style={styles.input}
                      value={userData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Nom</label>
                    <input
                      type="text"
                      style={styles.input}
                      value={userData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Email</label>
                    <div style={styles.inputWithBadge}>
                      <input
                        type="email"
                        style={styles.input}
                        value={userData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                      <span style={styles.verifiedBadge}>✓ Vérifié</span>
                    </div>
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Téléphone</label>
                    <div style={styles.inputWithBadge}>
                      <input
                        type="tel"
                        style={styles.input}
                        value={userData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                      <span style={styles.unverifiedBadge}>⚠ Non vérifié</span>
                    </div>
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Date de Naissance</label>
                    <input
                      type="date"
                      style={styles.input}
                      value={userData.dateOfBirth}
                      onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Pays</label>
                    <select
                      style={styles.input}
                      value={userData.country}
                      onChange={(e) => handleInputChange("country", e.target.value)}
                    >
                      <option>Tunisie</option>
                      <option>France</option>
                      <option>Maroc</option>
                      <option>Algérie</option>
                    </select>
                  </div>
                  <div style={styles.formGroupFull}>
                    <label style={styles.label}>Adresse</label>
                    <input
                      type="text"
                      style={styles.input}
                      value={userData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Ville</label>
                    <input
                      type="text"
                      style={styles.input}
                      value={userData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Code Postal</label>
                    <input
                      type="text"
                      style={styles.input}
                      value={userData.postalCode}
                      onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === "documents" && (
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Documents de Vérification</h2>
                <label style={styles.addButton}>
                  <input
                    type="file"
                    onChange={handleDocumentUpload}
                    style={styles.fileInput}
                  />
                  + Ajouter un document
                </label>
              </div>

              <div style={styles.infoBox}>
                <span style={{fontSize: '1.5rem'}}>ℹ️</span>
                <div>
                  <h4 style={styles.infoTitle}>Documents requis</h4>
                  <p style={styles.infoText}>
                    Veuillez télécharger une pièce d'identité valide et un justificatif de domicile 
                    de moins de 3 mois pour vérifier votre compte.
                  </p>
                </div>
              </div>

              <div style={styles.documentsList}>
                {documents.map((doc) => (
                  <div key={doc.id} style={styles.documentCard}>
                    <div style={styles.documentIcon}>
                      <span style={{fontSize: '2rem'}}>📄</span>
                    </div>
                    <div style={styles.documentInfo}>
                      <h4 style={styles.documentName}>{doc.name}</h4>
                      <p style={styles.documentDate}>
                        Téléchargé le {new Date(doc.uploadDate).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <div style={styles.documentActions}>
                      <span
                        style={{
                          ...styles.statusBadge,
                          background: `${getStatusColor(doc.status)}20`,
                          color: getStatusColor(doc.status)
                        }}
                      >
                        {getStatusText(doc.status)}
                      </span>
                      <button style={styles.iconButton}>👁️</button>
                      <button style={styles.iconButton}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Sécurité du Compte</h2>
              </div>

              <div style={styles.formCard}>
                <h3 style={styles.cardTitle}>Changer le Mot de Passe</h3>
                <div style={styles.formGrid}>
                  <div style={styles.formGroupFull}>
                    <label style={styles.label}>Mot de passe actuel</label>
                    <input
                      type="password"
                      style={styles.input}
                      placeholder="••••••••"
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Nouveau mot de passe</label>
                    <input
                      type="password"
                      style={styles.input}
                      placeholder="••••••••"
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Confirmer le mot de passe</label>
                    <input
                      type="password"
                      style={styles.input}
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <button style={styles.primaryButton}>
                  🔒 Mettre à jour le mot de passe
                </button>
              </div>

              <div style={styles.formCard}>
                <h3 style={styles.cardTitle}>Authentification à Deux Facteurs</h3>
                <div style={styles.securityOption}>
                  <div>
                    <h4 style={styles.optionTitle}>Activer 2FA</h4>
                    <p style={styles.optionDescription}>
                      Ajoutez une couche de sécurité supplémentaire à votre compte
                    </p>
                  </div>
                  <label style={styles.switch}>
                    <input type="checkbox" style={styles.switchInput} />
                    <span style={styles.slider}></span>
                  </label>
                </div>
              </div>

              <div style={styles.formCard}>
                <h3 style={styles.cardTitle}>Sessions Actives</h3>
                {[
                  { device: "Chrome - Windows", location: "Tunis, Tunisie", date: "Maintenant", current: true },
                  { device: "Safari - iPhone", location: "Tunis, Tunisie", date: "Il y a 2h", current: false },
                ].map((session, idx) => (
                  <div key={idx} style={styles.sessionCard}>
                    <div style={styles.sessionIcon}>
                      <span style={{fontSize: '1.5rem'}}>
                        {session.device.includes('Chrome') ? '💻' : '📱'}
                      </span>
                    </div>
                    <div style={styles.sessionInfo}>
                      <h4 style={styles.sessionDevice}>{session.device}</h4>
                      <p style={styles.sessionDetails}>
                        {session.location} • {session.date}
                      </p>
                    </div>
                    {session.current ? (
                      <span style={styles.currentBadge}>Session actuelle</span>
                    ) : (
                      <button style={styles.revokeButton}>Révoquer</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Legal Documents Tab */}
          {activeTab === "legal" && (
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <h2 style={styles.sectionTitle}>Documents Légaux</h2>
              </div>

              <div style={styles.legalList}>
                {[
                  { title: "Conditions d'utilisation", date: "Dernière mise à jour: 15 Jan 2024", icon: "📜" },
                  { title: "Politique de confidentialité", date: "Dernière mise à jour: 15 Jan 2024", icon: "🔐" },
                  { title: "Politique de cookies", date: "Dernière mise à jour: 10 Jan 2024", icon: "🍪" },
                  { title: "Mentions légales", date: "Dernière mise à jour: 01 Jan 2024", icon: "⚖️" },
                ].map((doc, idx) => (
                  <div key={idx} style={styles.legalCard}>
                    <div style={styles.legalIcon}>
                      <span style={{fontSize: '2rem'}}>{doc.icon}</span>
                    </div>
                    <div style={styles.legalInfo}>
                      <h4 style={styles.legalTitle}>{doc.title}</h4>
                      <p style={styles.legalDate}>{doc.date}</p>
                    </div>
                    <button style={styles.viewButton}>
                      Consulter →
                    </button>
                  </div>
                ))}
              </div>

              <div style={styles.dangerZone}>
                <h3 style={styles.dangerTitle}>🚨 Zone de Danger</h3>
                <p style={styles.dangerDescription}>
                  Actions irréversibles concernant votre compte
                </p>
                <button style={styles.dangerButton}>
                  Supprimer mon compte
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f8fafc',
    padding: '2rem',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  pageTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0 0 0.5rem 0',
  },
  pageSubtitle: {
    fontSize: '1rem',
    color: '#64748b',
    margin: 0,
  },
  saveButton: {
    padding: '0.75rem 1.5rem',
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  mainContent: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: '2rem',
  },
  sidebar: {
    background: '#fff',
    borderRadius: '1rem',
    padding: '1rem',
    height: 'fit-content',
    border: '1px solid #e2e8f0',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  navButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.875rem 1rem',
    background: 'transparent',
    border: 'none',
    borderRadius: '0.5rem',
    color: '#64748b',
    fontSize: '0.95rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s',
    textAlign: 'left',
  },
  navButtonActive: {
    background: '#eff6ff',
    color: '#3b82f6',
  },
  navIcon: {
    fontSize: '1.25rem',
  },
  content: {
    flex: 1,
  },
  section: {},
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: 0,
  },
  profileCard: {
    background: '#fff',
    borderRadius: '1rem',
    padding: '2rem',
    border: '1px solid #e2e8f0',
  },
  profileImageSection: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  },
  avatarLarge: {
    width: '150px',
    height: '150px',
    borderRadius: '1rem',
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  profileImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  avatarText: {
    fontSize: '3rem',
    fontWeight: '700',
    color: '#fff',
  },
  profileImageInfo: {
    flex: 1,
  },
  userName: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0 0 0.25rem 0',
  },
  userEmail: {
    fontSize: '1rem',
    color: '#64748b',
    margin: '0 0 1.5rem 0',
  },
  uploadButtons: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '0.75rem',
  },
  uploadButton: {
    padding: '0.75rem 1.25rem',
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  deleteButton: {
    padding: '0.75rem 1.25rem',
    background: '#fff',
    color: '#ef4444',
    border: '1px solid #e2e8f0',
    borderRadius: '0.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  fileInput: {
    display: 'none',
  },
  helpText: {
    fontSize: '0.875rem',
    color: '#94a3b8',
    margin: 0,
  },
  formCard: {
    background: '#fff',
    borderRadius: '1rem',
    padding: '2rem',
    border: '1px solid #e2e8f0',
    marginBottom: '1.5rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0 0 1.5rem 0',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.5rem',
    marginBottom: '1.5rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  formGroupFull: {
    gridColumn: '1 / -1',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#1e293b',
  },
  input: {
    padding: '0.75rem 1rem',
    border: '1px solid #e2e8f0',
    borderRadius: '0.5rem',
    fontSize: '0.95rem',
    color: '#1e293b',
    outline: 'none',
    transition: 'all 0.2s',
  },
  inputWithBadge: {
    position: 'relative',
  },
  verifiedBadge: {
    position: 'absolute',
    right: '0.75rem',
    top: '50%',
    transform: 'translateY(-50%)',
    padding: '0.25rem 0.75rem',
    background: '#10b98120',
    color: '#10b981',
    borderRadius: '0.375rem',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  unverifiedBadge: {
    position: 'absolute',
    right: '0.75rem',
    top: '50%',
    transform: 'translateY(-50%)',
    padding: '0.25rem 0.75rem',
    background: '#f59e0b20',
    color: '#f59e0b',
    borderRadius: '0.375rem',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  addButton: {
    padding: '0.5rem 1rem',
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  infoBox: {
    display: 'flex',
    gap: '1rem',
    padding: '1.5rem',
    background: '#eff6ff',
    border: '1px solid #bfdbfe',
    borderRadius: '1rem',
    marginBottom: '1.5rem',
  },
  infoTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1e40af',
    margin: '0 0 0.5rem 0',
  },
  infoText: {
    fontSize: '0.875rem',
    color: '#1e40af',
    margin: 0,
  },
  documentsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  documentCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '1.5rem',
    background: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: '1rem',
  },
  documentIcon: {
    width: '60px',
    height: '60px',
    background: '#f1f5f9',
    borderRadius: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  documentInfo: {
    flex: 1,
  },
  documentName: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 0.25rem 0',
  },
  documentDate: {
    fontSize: '0.875rem',
    color: '#64748b',
    margin: 0,
  },
  documentActions: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center',
  },
  statusBadge: {
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: '600',
  },
  iconButton: {
    width: '36px',
    height: '36px',
    background: '#f1f5f9',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontSize: '1.125rem',
  },
  primaryButton: {
    padding: '0.75rem 1.5rem',
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  securityOption: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem',
    background: '#f8fafc',
    borderRadius: '0.75rem',
  },
  optionTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 0.25rem 0',
  },
  optionDescription: {
    fontSize: '0.875rem',
    color: '#64748b',
    margin: 0,
  },
  switch: {
    position: 'relative',
    display: 'inline-block',
    width: '60px',
    height: '34px',
  },
  switchInput: {
    opacity: 0,
    width: 0,
    height: 0,
  },
  slider: {
    position: 'absolute',
    cursor: 'pointer',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: '#cbd5e1',
    borderRadius: '34px',
    transition: '0.4s',
  },
  sessionCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    background: '#f8fafc',
    borderRadius: '0.75rem',
    marginBottom: '1rem',
  },
  sessionIcon: {
    width: '48px',
    height: '48px',
    background: '#fff',
    borderRadius: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sessionInfo: {
    flex: 1,
  },
  sessionDevice: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 0.25rem 0',
  },
  sessionDetails: {
    fontSize: '0.875rem',
    color: '#64748b',
    margin: 0,
  },
  currentBadge: {
    padding: '0.5rem 1rem',
    background: '#10b98120',
    color: '#10b981',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: '600',
  },
  revokeButton: {
    padding: '0.5rem 1rem',
    background: '#fff',
    color: '#ef4444',
    border: '1px solid #e2e8f0',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  legalList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '2rem',
  },
  legalCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '1.5rem',
    background: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: '1rem',
  },
  legalIcon: {
    width: '60px',
    height: '60px',
    background: '#f1f5f9',
    borderRadius: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  legalInfo: {
    flex: 1,
  },
  legalTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 0.25rem 0',
  },
  legalDate: {
    fontSize: '0.875rem',
    color: '#64748b',
    margin: 0,
  },
  viewButton: {
    padding: '0.5rem 1rem',
    background: '#f1f5f9',
    color: '#1e293b',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  dangerZone: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '1rem',
    padding: '2rem',
  },
  dangerTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#dc2626',
    margin: '0 0 0.5rem 0',
  },
  dangerDescription: {
    fontSize: '0.875rem',
    color: '#991b1b',
    margin: '0 0 1.5rem 0',
  },
  dangerButton: {
    padding: '0.75rem 1.5rem',
    background: '#dc2626',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
};