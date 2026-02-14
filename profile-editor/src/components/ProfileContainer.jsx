import ProfileCard from "./ProfileCard";
import ProfileForm from "./ProfileForm";
import Button from "./Button";
import { useState } from "react";

function ProfileContainer() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Jane Doe",
    email: "jane.doe@example.com",
    role: "Software Engineer",
  });

  const handleSave = (newProfile) => {
    setProfile(newProfile);
    setIsEditing(false);
  };

  return (
    <section className="profile-container">
      {isEditing ? (
        <ProfileForm profile={profile} onSave={handleSave}>
          <Button className="btn-save" text="Save" type="submit" />
          <Button
            className="btn-cancel"
            text="Cancel"
            type="button"
            onClick={() => setIsEditing(false)}
          />
        </ProfileForm>
      ) : (
        <ProfileCard
          name={profile.name}
          email={profile.email}
          role={profile.role}
        >
          <Button
            className="btn-edit"
            text="Edit Profile"
            onClick={() => setIsEditing(true)}
          />
        </ProfileCard>
      )}
    </section>
  );
}

export default ProfileContainer;
