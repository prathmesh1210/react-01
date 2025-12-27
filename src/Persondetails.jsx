import { personsData } from "./personData";

export const Persondetails=()=>{

    const calculateAge=(dob)=>{
         const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    // Check if birthday has occurred this year or not
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  return (
    <div>
      <h2>Person Details</h2>

      {personsData.map((person, index) => (
        <div key={index}>
          <p><b>Name:</b> {person.name}</p>
          <p><b>Date of Birth:</b> {person.dateOfBirth}</p>
          <p><b>Age:</b> {calculateAge(person.dateOfBirth)}</p>
          <hr />
        </div>
      ))}
    </div>
  )
}
