import { FC, useRef, useState } from 'react';
import contactUs from '../../assets/contact_us.svg';
import emailjs from 'emailjs-com';
import { toast } from 'react-toastify';
import NavBar from './NavBar';
import './common.css';

const Contact: FC = () => {
  // Use proper typing for refs
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [sent, setSent] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const name = nameRef.current?.value ?? '';
    const email = emailRef.current?.value ?? '';
    const phone = phoneRef.current?.value ?? '';
    const message = messageRef.current?.value ?? '';

    if (!name || !email || !phone || !message) {
      setError(true);
      return;
    }

    emailjs
      .send(
        'default_service',
        'template_i0rsb6e',
        {
          to_email: 'lakshyasinght2003@gmail.com',
          from_name: name,
          from_email: email,
          from_phone: phone,
          message: message,
        },
        'komQyHIVGNNphiys5'
      )
      .then((response: any) => {
        console.log('Email sent successfully:', response.text);
        setSent(true);
        setError(false);

        // Reset the form
        if (nameRef.current) nameRef.current.value = '';
        if (emailRef.current) emailRef.current.value = '';
        if (phoneRef.current) phoneRef.current.value = '';
        if (messageRef.current) messageRef.current.value = '';

        toast.success("Your response has been submitted!");

      })
      .catch((err: any) => {
        console.error('Email send failed:', err);

        toast.error("Failed to send!");

      });
    };

  return (

    <>
    <NavBar />

    <div className="Contact">
      <div className="contact_box">
        <div className="contact_box_img">
          <img src={contactUs} alt="Contact Us" />
        </div>
        <div className="contact_form">
          <h2>Contact</h2>
          <input ref={nameRef} className="input_name" placeholder="Full Name" type="text" />
          <input ref={emailRef} className="input_email" placeholder="Email" type="email" />
          <input ref={phoneRef} className="input_mobile" placeholder="Mob. Number" type="text" />
          <textarea ref={messageRef} className="input_message" placeholder="Message" />
          <button className="send_msg" onClick={handleSubmit}>
            Send
          </button>
        </div>
      </div>
    </div>

    </>
  );
};

export default Contact;