import React, { useState } from 'react';
import FormInput from './FormInput';
import FormRadio from './FormRadio';
import FormSelect from './FormSelect';
import FormTextarea from './FormTextarea';
import FormCheckbox from './FormCheckbox';
import SubmitButton from './SubmitButton';

function SpeakerForm() {
<<<<<<< HEAD
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    talkType: '',
    tshirt: 'Extra Small',
=======
  const sizes = [
    { value: 'xs', label: 'Extra Small' },
    { value: 's', label: 'Small' },
    { value: 'm', label: 'Medium' },
    { value: 'l', label: 'Large' },
    { value: 'xl', label: 'Extra Large' }
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    talkType: 'workshop',
    tshirt: sizes[0].value,
>>>>>>> f2424f0 (inital commit)
    abstract: '',
    available: false
  });

  const handleChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

<<<<<<< HEAD
  const handleSubmit = (e) => {
    e.preventDefault();
=======
  const validateEmail = (email) => {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      alert('Please enter a valid email address.');
      return;

    }


>>>>>>> f2424f0 (inital commit)
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!\n\nCheck the console for form data.');
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormInput
        label="Name"
        id="name"
        name="name"
        type="text"
        value={formData.name}
        onChange={handleChange}
        required
      />
<<<<<<< HEAD
      
=======

>>>>>>> f2424f0 (inital commit)
      <FormInput
        label="Email"
        id="email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="you@example.com"
        required
      />
<<<<<<< HEAD
      
=======

>>>>>>> f2424f0 (inital commit)
      <FormRadio
        label="Type of Talk"
        name="talkType"
        value={formData.talkType}
        onChange={handleChange}
        options={[
          { value: 'main', label: 'Main Stage' },
          { value: 'workshop', label: 'Workshop' }
        ]}
        required
      />
<<<<<<< HEAD
      
=======

>>>>>>> f2424f0 (inital commit)
      <FormSelect
        label="T-Shirt Size"
        id="tshirt"
        name="tshirt"
        value={formData.tshirt}
        onChange={handleChange}
<<<<<<< HEAD
        options={['Extra Small', 'Small', 'Medium', 'Large', 'Extra Large']}
        required
      />
      
=======
        options={sizes}
        required


      />

>>>>>>> f2424f0 (inital commit)
      <FormTextarea
        label="Abstract"
        id="abstract"
        name="abstract"
        value={formData.abstract}
        onChange={handleChange}
        description="Describe your talk in 500 words or less"
        required
      />
<<<<<<< HEAD
      
=======

>>>>>>> f2424f0 (inital commit)
      <div className="form-group full" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '12px' }}>
        <label style={{ marginBottom: 0, minWidth: '70px', marginTop: '8px', textAlign: 'right' }}></label>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div id="available-row" style={{ display: 'flex', alignItems: 'center', marginTop: '4px', gap: 0, width: '70%' }}>
            <FormCheckbox
              id="available"
              name="available"
              checked={formData.available}
              onChange={handleChange}
              label="I'm actually available the date of the talk"
            />
          </div>
        </div>
      </div>
<<<<<<< HEAD
      
=======

>>>>>>> f2424f0 (inital commit)
      <div style={{ width: '70%', display: 'flex', flexDirection: 'row', alignItems: 'center', marginTop: 0, paddingLeft: '80px' }}>
        <SubmitButton />
      </div>
    </form>
  );
<<<<<<< HEAD
}

=======

  
}


>>>>>>> f2424f0 (inital commit)
export default SpeakerForm;
