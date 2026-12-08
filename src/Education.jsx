function Education(){
    return(
        <>
        <section id="education" className="education-section">
            <div className="container">
                <h2 className="section-title text-white" data-aos = "fade-right">Education</h2>
                <div data-aos="fade-left">
                    <div className="education-card">
                        <h3>Bachelor of Engineering (B.E.)</h3>
                        <h4>Computer Science and Engineering</h4>
                        <p>Aalim Muhammed Salegh College of Engineering, Chennai</p>
                        <div className="education-details">
                            <span>2022 - 2026</span>
                            <span>CGPA : 8.00</span>
                        </div>
                    </div>
                </div>
                
                <div data-aos = "fade-right">
                    <div className="education-card" >
                        <h3>HSC</h3>
                        <p>Everwin Matriculation Higher Secondary School, Chennai</p>
                        <div className="education-details">
                            <span>2021 - 2022</span>
                            <span>MARKS : 520 / 600</span>
                        </div>
                    </div>
                </div>
                
                <div data-aos = "fade-left">
                    <div className="education-card" >
                        <h3>SSLC</h3>
                        <p>Everwin Matriculation Higher Secondary School, Chennai</p>
                        <div className="education-details" >
                            <span>2019 - 2020</span>
                            <span>MARKS : 387 / 500</span>
                        </div>
                    </div>
                </div>
                
            </div>
        </section>
        </>
    )
}
export default Education