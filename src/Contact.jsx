import {FaGithub, FaLinkedin} from 'react-icons/fa'
import {useState} from 'react';
function Contact(){

    const [ submitted, setSubmitted] = useState(false); 
    const [isSubmitting, setIsSubmitting] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        setIsSubmitting(true);
        try{
            const response = await fetch("/",{
                method : "POST",
                headers : {
                    "Content-Type" : "application/x-www-form-urlencoded",
                },
                body : new URLSearchParams(formData).toString()
            });
            if(response.ok){
                setSubmitted(true);
                form.reset();
            }
            else{
                alert("Something went wrong. Please try again.");
            }
        }
        catch(err){
            alert("Unable to submit your message")
        }
        finally{
            setIsSubmitting(false);
        }
    };
    return(
        <>
        <section id="contact" className="contact-section">
            <div className="container" data-aos = "fade-up">
                <h2 className="section-title text-white">Contact Me</h2>
                <p className="contact-intro">
                    I'm open to oppurtunities and would love to connect. Feel free to reach out!
                </p>
                <form className="contact-form" name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit}>
                    <input type="hidden" name="form-name" value="contact"/>
                    <div className="form-group">
                        <label htmlFor="examplenameinput" className="form-label">Your Name</label>
                        <input type="text" id="examplenameinput" className="form-control" name="name" placeholder="Enter Your Name" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="exampleemailinput" className="form-label">Your Email</label>
                        <input type="email" id="exampleemailinput" className="form-control" name="email" placeholder="Enter Your Email" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="examplesubjectinput" className="form-label">Subject</label>
                        <input type="text" id="examplesubjectinput" className="form-control" name="subject" placeholder="Enter Subject" required/>
                    </div>
                    <div className="form-group">
                        <label htmlFor="examplemessageinput">Your Message</label>
                        <textarea name="message" id="examplemessageinput" placeholder="Enter Your Message" rows="5" required></textarea>
                    </div>
                    <button type="submit" className="submit-btn" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit"}</button>
                    {submitted && (
                        <p className="success-message">Thank You! Your message has been submitted successfully</p>
                    )}
                </form>

                <div className="social-links">
                    <a href="https://github.com/NAJMUDEEN-04" target="_blank" rel="noreferrer"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/najmudeen-sait-m" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                    
                </div>
            </div>
        </section>
        </>
    )
}
export default Contact