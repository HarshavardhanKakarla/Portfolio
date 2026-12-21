import React, { useRef } from "react";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { Snackbar } from "@mui/material";
import Alert from "@mui/material/Alert";
import Reveal from "../../utils/Reveal";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  padding: 48px 24px 96px;
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  gap: 14px;
`;

const Eyebrow = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: ${({ theme }) => theme.accent};
`;

const Title = styled.h2`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2rem, 4vw, 2.75rem);
  text-align: center;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
`;

const Desc = styled.p`
  font-size: 1.05rem;
  text-align: center;
  max-width: 600px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

const FlexBox = styled.div`
  display: flex;
  width: 100%;
  gap: 28px;
  justify-content: center;
  align-items: stretch;
  margin-top: 28px;
  @media (max-width: 960px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const FormContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: stretch;
`;

const ContactForm = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 28px;
  border-radius: 18px;
  gap: 14px;
`;

const ContactTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.35rem;
  margin-bottom: 4px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const ContactInput = styled.input`
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  outline: none;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 13px 16px;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:focus {
    border-color: ${({ theme }) => theme.accent};
    background-color: rgba(255, 255, 255, 0.05);
  }
`;

const ContactInputMessage = styled.textarea`
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  outline: none;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 13px 16px;
  resize: vertical;
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:focus {
    border-color: ${({ theme }) => theme.accent};
    background-color: rgba(255, 255, 255, 0.05);
  }
`;

const ContactButton = styled.button`
  width: 100%;
  text-align: center;
  background: linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%);
  padding: 14px 18px;
  margin-top: 4px;
  border-radius: 12px;
  border: none;
  color: #FFFFFF;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 26px rgba(124, 58, 237, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 32px rgba(124, 58, 237, 0.45);
  }
`;

const MapContainer = styled.div`
  flex: 1;
  display: flex;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  min-height: 360px;

  iframe {
    width: 100%;
    height: 100%;
    min-height: 360px;
    border: none;
    filter: invert(90%) hue-rotate(180deg) contrast(95%);
  }
`;

const Contact = () => {
  const [open, setOpen] = React.useState(false);
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service1906k",
        "template_xp5xet6",
        form.current,
        "9B95k03d8WJkPErDr"
      )
      .then(
        () => {
          setOpen(true);
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  return (
    <Container id="contact">
      <Wrapper>
        <Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <Eyebrow>Get In Touch</Eyebrow>
            <Title>Contact</Title>
            <Desc>
              Feel free to reach out for research collaborations, engineering roles, or project inquiries.
            </Desc>
          </div>
        </Reveal>

        <FlexBox>
          <FormContainer>
            <ContactForm ref={form} onSubmit={handleSubmit}>
              <ContactTitle>Send a Message</ContactTitle>
              <ContactInput placeholder="Your Email" name="from_email" type="email" required />
              <ContactInput placeholder="Your Name" name="from_name" required />
              <ContactInput placeholder="Subject" name="subject" required />
              <ContactInputMessage placeholder="Message" rows="4" name="message" required />
              <ContactButton type="submit">Send Message</ContactButton>
            </ContactForm>
          </FormContainer>

          <MapContainer>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1292.6528445731983!2d85.17296534233694!3d25.620840298710416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1755610081993!5m2!1sen!2sin"
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
              title="Location Map"
            />
          </MapContainer>
        </FlexBox>

        <Snackbar open={open} autoHideDuration={6000} onClose={() => setOpen(false)}>
          <Alert onClose={() => setOpen(false)} severity="success" variant="filled">
            Your email was sent successfully — Harsha will get back to you soon!
          </Alert>
        </Snackbar>
      </Wrapper>
    </Container>
  );
};

export default Contact;
