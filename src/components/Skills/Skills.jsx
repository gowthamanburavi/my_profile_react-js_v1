import React from 'react'

const skillsData = [
    { name: 'React.js', icon: 'https://img.icons8.com/plasticine/100/000000/react.png' },
    { name: 'TypeScript', icon: 'https://img.icons8.com/color/96/000000/typescript.png' },
    { name: 'Redux Toolkit', icon: 'https://img.icons8.com/color/96/000000/redux.png' },
    { name: 'Next.js', icon: 'https://img.icons8.com/color/96/000000/nextjs.png' },
    { name: 'JavaScript', icon: 'https://img.icons8.com/color/96/000000/javascript--v1.png' },
    { name: 'Material-UI', icon: 'https://img.icons8.com/color/96/000000/material-ui.png' },
    { name: 'Tailwind CSS', icon: 'https://img.icons8.com/color/96/000000/tailwind_css.png' },
    { name: 'HTML5', icon: 'https://img.icons8.com/color/96/000000/html-5--v1.png' },
    { name: 'CSS3', icon: 'https://img.icons8.com/color/96/000000/css3.png' },
    { name: 'Git', icon: 'https://img.icons8.com/color/96/000000/git.png' },
    { name: 'Vite', icon: 'https://img.icons8.com/color/96/000000/vite.png' },
    { name: 'Node.js', icon: 'https://img.icons8.com/color/96/000000/nodejs.png' },
];

export const Skills = () => {
    return (
        <section className="skills" id="skills">
            <h1 className="topic-heading">Technical Skills</h1>
            <div className="skills-icons">
                {skillsData.map((skill, index) => (
                    <div className="skill-item" key={index}>
                        <img src={skill.icon} alt={skill.name} className="icon" />
                        <span className="skill-name">{skill.name}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}
