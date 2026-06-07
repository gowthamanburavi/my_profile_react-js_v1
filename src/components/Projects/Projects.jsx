import React from 'react'
import gtmar from "../../images/gtmar-one.png"
import quiz from "../../images/quiz_you.png"
import todo from "../../images/redux_todo.png"

export const Projects = () => {
    return (
        <div>
            {/* <!-- Projects --> */}
            <section className="projects" id="projects">
                <h1 className="topic-heading">Some of my Projects</h1>
                <div className="projects-container">
                    <div className="project-card">
                        <img src={quiz.src || quiz} alt="" className="project-image" />
                        <h2 className="project-title">Quiz You!</h2>
                        <p className="project-desc">A quiz with questions from Open Trivia database API using React, React-Hooks, React-router, Context API and CSS for style the project</p>
                        <a href="https://serene-benz-e8e393.netlify.app/" className="btn btn-demo-live">Live demo</a>
                        <a href="https://github.com/gowthamanburavi/trivia_quiz" className="btn btn-git-repo">GitHub repo</a>
                    </div>
                    <div className="project-card">
                        <img src={gtmar.src || gtmar} alt="" className="project-image" />
                        <h2 className="project-title">gtmar.one</h2>
                        <p className="project-desc">My portfolio built with React JS and styling with stylesheets</p>
                        {/* <!-- <button class="btn btn-demo-live">Live demo</button> --> */}
                        <a href="https://github.com/gowthamanburavi/my_profile_react-js_v1" className="btn btn-git-repo" style={{ borderRadius: "10px 10px 10px 10px", }}>GitHub repo</a>
                    </div>
                    <div className="project-card">
                        <img src={todo.src || todo} alt="" className="project-image" />
                        <h2 className="project-title">TODO with Redux</h2>
                        <p className="project-desc">A TODO app with React, Redux for state management and effects with Framer motion.</p>
                        <a href="https://adoring-galileo-2e3951.netlify.app/" className="btn btn-demo-live">Live demo</a>
                        <a href="https://github.com/gowthamanburavi/react-redux-todo_list-app" className="btn btn-git-repo">GitHub repo</a>
                    </div>
                </div>
            </section>
        </div>
    )
}
