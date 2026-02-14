import { useState } from "react";
import ProfileHeader from "./ProfileHeader";

function ProfileForm({ profile, onSave, children }) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [role, setRole] = useState(profile.role);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !role) {
      alert("Please fill in all fields");
      return;
    }

    onSave({ name, email, role });
  };

  return (
    <section>
      <ProfileHeader>
        <h2>Edit Profile</h2>
      </ProfileHeader>
      <form className="profile-form" onSubmit={handleSubmit}>
        <InputField
          label="Name"
          value={name}
          onChange={handleNameChange}
          type="text"
          id="name"
        />
        <InputField
          label="Email"
          value={email}
          onChange={handleEmailChange}
          type="email"
          id="email"
        />
        <InputField
          label="Role"
          value={role}
          onChange={handleRoleChange}
          type="text"
          id="role"
        />
        <div className="action-buttons">{children}</div>
      </form>
    </section>
  );
}

function InputField({ label, type, id, value, onChange }) {
  return (
    <div className="input-field">
      <label htmlFor={id}>{label}</label>
      <input type={type} id={id} value={value} onChange={onChange} />
    </div>
  );
}

export default ProfileForm;
