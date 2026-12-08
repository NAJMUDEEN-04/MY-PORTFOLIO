function Projects(){
    return(
        <>
        <section id="projects" className="project-section">
            <div className="container" data-aos = "fade-up">
                <h2 className="section-title text-white">My Projects</h2>
                <div className="project-container">
                    <div className="project-card" data-aos="fade-up">
                        <img src="return-prediction-image.png" alt="" className="project-image"/>
                        <h3>E-Commerce Product Return Prediction</h3>
                        <p>Developed a Machine Learning application to predict whether an 
                            e-commerce product is likely to be returned based on customer and product details
                        </p>
                        <div className="tech-stack">
                            <span>Bootstrap</span>
                            <span>React.js</span>
                            <span>CSS</span>
                            <span>Python</span>
                            <span>Machine Learning</span>
                            <span>Django REST Framework</span>
                        </div>
                        <button
                            className="private-repo-btn"
                            onClick={() => alert("This project's source code is private. Please contact the project owner for further information.")}>Private Repository</button>
                    </div>

                    <div className="project-card" data-aos="fade-up">
                        <img src="job-portal-image.png" alt="" className="project-image"/>
                        <h3>Job Portal Application</h3>
                        <p>Developed a Job portal application that connects students and HR users, allowing
                            HR users to manage job postings and students to explore and apply for jobs.
                        </p>
                        <div className="tech-stack">
                            <span>Bootstrap</span>
                            <span>React.js</span>
                            <span>CSS</span>
                            <span>MySQL</span>
                            <span>Python</span>
                            <span>Django REST Framework</span>
                        </div>
                        <button
                            className="private-repo-btn"
                            onClick={() => alert("This project's source code is private. Please contact the project owner for further information.")}>Private Repository</button>
                    </div>
                    <div className="project-card" data-aos="fade-up">
                        <img src="/e-commerce-login.png" alt="" className="project-image"/>
                        <h3>E-Commerce Website</h3>
                        <p>Developed an e-commerce website using Django, implementing product browsing and shopping functionality
                        </p>
                        <div className="tech-stack">
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>MySQL</span>
                            <span>Python</span>
                            <span>Django</span>
                        </div>
                        <button
                            className="private-repo-btn"
                            onClick={() => alert("This project's source code is private. Please contact the project owner for further information.")}>Private Repository</button>
                    </div>
                </div>

            </div>
        </section>
        </>
    )
}
export default Projects