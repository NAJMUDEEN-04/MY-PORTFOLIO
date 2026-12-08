function Home(){
    return(
        <section id="home" className="home-section">
            <div className="container-fluid">
                <div className="home-content" data-aos = "fade-up">
                    <img src="profile-pic.jpg" alt="Najmudeen Sait" className="profile-image"/>
                    <h1>Hi, I am Najmudeen Sait M</h1>
                    <h3>Software Developer</h3>
                    <p>Computer Science Engineering Graduate
                        Passionate about building web application
                        and exploring Artificial Intelligence
                        and Machine Learning
                    </p>
                    <a href="#projects" className="btn btn-transparent btn-outline-light me-4 py-2 px-4">View Projects</a>
                    <a href="#contact" className="btn btn-transparent btn-outline-light me-3 py-2 px-4">Contact Me</a>
                </div>
            </div>
        </section>
    )
}
export default Home