import React, { useState } from "react";

function RegistrationForm (){
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const [course, setCourse] = useState('');
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);
  
    const handleSubmit = (e) => {
        e.preventDefault();

        if(!firstName){
            setErrors((prev) => ({...prev, firstName: 'First name is required'}));
            return;
        }
        if(!lastName){
            setErrors((prev) => ({...prev, lastName: 'Last name is required'}));
            return;
        }
        if (!email.trim()) {
            setErrors((prev) => ({ ...prev, email: 'Email is required' }));
            return;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            setErrors((prev) => ({ ...prev, email: 'Please enter a valid email address' }));
            return;
        }
        if (age <= 18) {
            setErrors((prev) => ({ ...prev, age: 'You must be over 18 to register' }));
            return;
        }
        if (!course) {
            setErrors((prev) => ({ ...prev, course: 'Please select a course' }));
            return;
        }

        setErrors({});
        setIsSubmitted(true);
    };

return (
        <div className="main">
        <h2> COURSE REGISTRATION FORM</h2>
        <form onSubmit={handleSubmit} >
            <label htmlFor="firstname"> First name </label>
            <input type="text" name="firstname" className="input" required value={firstName}
            onChange={(e) => setFirstName(e.target.value)}></input>
           
            <label htmlFor="lastname"> Last name</label>
            <input type="text" name="lastname" className="input" required value={lastName}
            onChange={(e) => setLastName(e.target.value)}></input>

            <label htmlFor="email"> Email </label>
            <input type="email" name="email" className="input" required value={email} 
            onChange={(e) => setEmail(e.target.value)}></input>

            <label htmlFor="age"> Age </label>
            <input type="number" name="age" className="input" required value={age}
            onChange={(e) => setAge(e.target.value)}></input>
            
            <label htmlFor="courses"> Course </label>
            <select name="course" id="course" className="input" value={course} onChange={(e) => setCourse(e.target.value)}>
                <option value="">Select a course</option>
                <option value="English">English</option>
                <option value="Maths">Maths</option>
                <option value="Biology">Biology</option>
                <option value="Chemistry">Chemistry</option>
            </select>
            <button type="submit" id="btn"> Submit</button>
        </form>
        {Object.keys(errors).map((key) => (
            <p key={key} style={{ color: 'red', fontSize: '14px' }}>
                {errors[key]}
            </p>
        ))}
        </div>
)
}

export default RegistrationForm;