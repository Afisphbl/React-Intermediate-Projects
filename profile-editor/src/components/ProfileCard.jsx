import ProfileHeader from "./ProfileHeader";

function ProfileCard({ name, email, role, children }) {
  return (
    <section className="profile-card">
      <ProfileHeader>
        <span className="avatar" style={{ color: "white" }}>
          {name.charAt(0).toUpperCase()}
        </span>
        <h2>{name}</h2>
        <p>{role}</p>
      </ProfileHeader>
      <div className="profile-details">
        <h3>
          Email:
          <span style={{ fontWeight: "normal", marginLeft: "10px" }}>
            {email}
          </span>
        </h3>
      </div>

      {children}
    </section>
  );
}

export default ProfileCard;
