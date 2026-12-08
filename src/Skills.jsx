import {useState} from 'react';
function Skills(){
    
    const [ActiveTab, setActiveTab] = useState("technical")
    const technicalskills = [
        "Python",
        "Java",
        "JavaScript",
        "HTML",
        "CSS",
        "React",
        "Django",
        "Django REST Framework",
        "Bootstrap",
        "SQL",
        "Machine Learning",
        "AI",
        "Numpy",
        "Pandas",
        "Matplotlib",
        "Seaborn"
    ]
    const softskills = [
        "Problem Solving",
        "Communication",
        "Teamwork",
        "Time Management",
        "Adaptibility",
        "Quick Learning"
    ]

    return(
        <>
        <section id="skills" className="skills-section">
            <div className="container" data-aos = "fade-up">
                <h2 className="section-title text-white">My Skills</h2>
                <div className="skills-tab" >
                    <button className={ActiveTab === "technical" ? "active" : ""}
                        onClick={() => setActiveTab("technical")}>Technical Skills</button>
                    <button className={ActiveTab === "soft" ? "active" : ""}
                        onClick={() => setActiveTab("soft")}>Soft Skills</button>
                </div>
            </div>
            <div className="skills-container" data-aos = "fade-up">  
                {(ActiveTab === "technical" ? technicalskills : softskills)
                    .map((skill, index) => (
                        <div key={index} className="skills-card">{skill}</div>
                    ))}
            </div>
        </section>
        </>
    )
}
export default Skills