
import Particles from '@tsparticles/react';


function Backgroundparticles(){
    
    const particlesLoaded = async (container) => {
        console.log("Particles Loaded", container);
        console.log("No.of.Particles:", container?.particles?.count);
    }
    return(
        <>
        
        <Particles
            id = "tsparticles"
            particlesLoaded={particlesLoaded}
            options={{
                fullScreen:{
                    enable : true,
                    zIndex : 0
                },
                background:{
                    color:{
                        value : "transparent"
                    }
                },
                particles:{
                    number:{
                        value: 50,
                        density:{
                            enable: true
                        }
                    },
                    color: {
                        value: "#4ADE80"
                    },
                    shape: {
                        type: "circle"
                    },
                    opacity: {
                        value : {
                            min: 0.5,
                            max: 0.8
                        }
                    },
                    size: {
                        value: {
                            min: 1,
                            max: 4
                        }
                    },
                    shadow: {
                        enable: true,
                        color: "#4ADE80",
                        blur: 8
                    },
                    move: {
                        enable: true,
                        speed: 0.8,
                        direction: "none",
                        random: true,
                        straight: false,
                        outModes : {
                            default: "out"
                        }
                    }
                }
            }}
        />
        
        </>
    )
}
export default Backgroundparticles