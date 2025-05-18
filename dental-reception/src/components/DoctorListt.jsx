
import React from 'react';

const doctors = [
    {
        id: 1,
        name: "Dr. John Doe",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST7EROErGMU6DGwQwhcFOMMPt4tTxdnoOpCQ&s",
        rating: 4.5,
        availability: "Mon, Wed, Fri: 9 AM - 5 PM",
        specialty: "General Dentistry"
    },
    {
        id: 2,
        name: "Dr. Jane Smith",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT68gbCQW6u_-WJBcXvLLU6BGgPCEptLlQuEg&s",
        rating: 4.8,
        availability: "Tue, Thu: 10 AM - 6 PM",
        specialty: "Cosmetic Dentistry"
    },
    {
        id: 3,
        name: "Dr. Emily Johnson",
        image: "https://previews.123rf.com/images/puhhha/puhhha1510/puhhha151000577/45743843-dentist-doctor-portrait-young-man-at-his-workplace-dental-clinic.jpg",
        rating: 4.7,
        availability: "Mon - Fri: 8 AM - 4 PM",
        specialty: "Pediatric Dentistry"
    },
    {
        id: 4,
        name: "Dr. Michael Brown",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKG4xENKZpoR5tfLsmQ3kVI3ZRwEx0S6SJhw&s",
        rating: 4.6,
        availability: "Mon, Tue, Thu: 9 AM - 5 PM",
        specialty: "Orthodontics"
    },
    {
        id: 5,
        name: "Dr. Sarah Wilson",
        image: "https://www.shutterstock.com/image-photo/people-medicine-stomatology-healthcare-concept-260nw-274029437.jpg",
        rating: 4.9,
        availability: "Wed, Fri: 10 AM - 6 PM",
        specialty: "Oral Surgery"
    },
    {
        id: 6,
        name: "Dr. David Lee",
        image: "https://www.shutterstock.com/image-photo/dentist-portrait-man-arms-crossed-600nw-2336909817.jpg",
        rating: 4.4,
        availability: "Mon - Fri: 8 AM - 4 PM",
        specialty: "Periodontics"
    }
];

const DoctorList = () => {
    return (
        <div>
            <h1>Doctor List</h1>
            <div className="doctor-grid">
                {doctors.map(doctor => (
                    <div key={doctor.id} className="doctor-card">
                        <img src={doctor.image} alt={doctor.name} />
                        <div className="doctor-info">
                            <h2>{doctor.name}</h2>
                            <p className="rating">Rating: {doctor.rating} ⭐</p>
                            <p className="availability">Availability: {doctor.availability}</p>
                            <p className="specialty">Specialty: {doctor.specialty}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DoctorList;