import React from 'react'
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
    const sectionRef = useRef((null));
    const project1Ref = useRef((null));
    const project2Ref = useRef((null));
    const project3Ref = useRef((null));


    useGSAP(() => {
        const projects = [project1Ref.current, project2Ref.current, project3Ref.current];

        projects.forEach((card, index) => {
            gsap.fromTo(
                card,
                {
                    y: 50,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom-=100',
                        toggleActions: 'play none none reverse',
                    }
                }
            )
        })
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.5 })
    }, []);

    return (
        <section id='work' ref={sectionRef} className='app-showcase'>
            <div className='w-full'>
                <div className='showcaselayout'>
                    {/* Left */}
                    <div className='first-project-wrapper' ref={project1Ref}>
                        <div>
                            <img src="/images/eco-app.png" alt="Eco App" />
                        </div>
                        <div className='text-content'>
                            <h2>Sustainable Shopping Made Simple With a powerful, User-Friendly App called Eco-Store</h2>
                            <p className='text-white-50 md:text-xl'>
                                An app built with React Native, Expo, & TailwindCSS for a fast,
                                eco-friendly shopping experience.
                            </p>
                        </div>
                    </div>
                    {/* Right */}
                    <div className='project-list-wrapper overflow-hidden '>
                        <div className='project group' ref={project2Ref}>
                            <div className='image-wrapper  bg-[#FFFFFF] '>
                                <img src="/images/rahti-4.png" alt="Rahti Store - E-commerce Website" />
                            </div>
                            <div className="content">
                                <div className="text">
                                    <h2 className='flex'>Rahti Store - E-commerce Website</h2>
                                    <p>A modern e-commerce platform designed for library management and digital resources.</p>
                                </div>
                                <img src="/images/arrow-right.svg" className="icon-arrow" alt="arrow" />
                            </div>
                        </div>
                        <div className='project group' ref={project3Ref}>
                            <div className='image-wrapper bg-[#FFFFFF]'>
                                <img src="/images/eco-store1.png" alt="Eco-Friendly Store" />
                            </div>
                            <div className="content">
                                <div className="text">
                                    <h2> Eco-Friendly Store</h2>
                                    <p>A sustainable shopping application promoting organic and earth-friendly products.</p>
                                </div>
                                <img src="/images/arrow-right.svg" className="icon-arrow" alt="arrow" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default ShowcaseSection
