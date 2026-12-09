type Doctor =  {
    id: string,
    firstName : string,
    lastName: string,
    specialty : string,
}

type DoctorResponse = {

    data : {
        doctors : Doctor[],
        pagination: {total : number};
    }
};

export default async function DoctorPage() {
    const response = await fetch(
        "http://localhost:4000/api/v1/doctors?page=1&limit=10",
        {cache: "no-store"}
    );

    if(!response.ok){
        throw new Error(`Doctors Api returned ${response.status}`);
    }

    const result : DoctorResponse = await response.json();
    const {doctors,pagination} = result.data;

    return (
         <main>
      <h1>Doctor directory</h1>
      <p>Matching doctors: {pagination.total}</p>

      {doctors.length === 0 ? (
        <p>No doctors found.</p>
      ) : (
        <ul>
          {doctors.map((doctor) => (
            <li key={doctor.id}>
              Dr. {doctor.firstName} {doctor.lastName} — {doctor.specialty}
            </li>
          ))}
        </ul>
      )}
    </main>
    );
}