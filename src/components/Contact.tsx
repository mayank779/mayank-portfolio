import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:mayankprajapati999@gmail.com" data-cursor="disable">
                mayankprajapati999@gmail.com
              </a>
            </p>
            <h4>Mobile</h4>
            <p>
              <a href="tel:+918882663340" data-cursor="disable">
                +91 8882663340
              </a>
            </p>
            <h4>Location</h4>
            <p>Gurugram, India</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://mayank-portfolio-tawny.vercel.app/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Portfolio <MdArrowOutward />
            </a>
            <a
              href="https://github.com/mayank779"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/mayank779"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Mayank Kumar Prajapati</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
