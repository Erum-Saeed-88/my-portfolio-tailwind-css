import React from 'react';
import ProjectCard from './ProjectsCard'; 

export default function Projects () {
  return (
    <div id="Projects" className='p-10 md:p-24 text-white'>
      <h1 className='flex justify-center text-2xl md:text-4xl text-white font-bold'>Projects</h1>
    <div className="py-12 px-8 flex flex-wrap gap-6 justify-center">
      
      {/* Project Card 1 */}
      <ProjectCard
        title="Project 1: ToDo App with AI Chatbot"
        main="A Next.js, Fast API & NeonDB based App for managing and organizing your tasks efficiently."
        demoLink="https://todo-ai-chatbot-theta.vercel.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/Todo-AI-Chatbot.git" 
      />

      {/* Project Card 2 */}
      <ProjectCard
        title="Project 2: Charity Website "
        main="A HTML, Css based multi-pages interactive Website...!"
        demoLink="https://charity-website-00.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/Charity-website.git" 
      />

      {/* Project Card 3 */}
      <ProjectCard
        title="Project 3: Bexon Website"
        main="A React.js based multi-pages animated website...!"
        demoLink="https://ubiquitous-croissant-c916a0.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/themeforest-website-04.git" 
      />

      {/* Project Card 4 */}
      <ProjectCard
        title="Project 4: Animated Mobile Website "
        main="An Interactive & Responsive Animated website built with HTML & CSS."
        demoLink="https://animated-website-01.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/Animated-Website" 
      />

      {/* Project Card 5 */}
      <ProjectCard
        title="Project 5: Interactive Portfolio"
        main="An Interactive Portfolio built with HTML & CSS,allowing users to showcase their skills."
        demoLink="https://portfolioassignment11.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/SMIT-Portfolio-Assignment" 
      />

      {/* Project Card 6 */}
      <ProjectCard
        title="Project 6: CourSpace Website Landing-page"
        main="A React.js based animated website...!"
        demoLink="https://superlative-heliotrope-f18b7c.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/courspace-landingpage.git" 
      />

      {/* Project Card 7 */}
      <ProjectCard
        title="Project 7: Interactive Dynamic Resume "
        main="A TypeScript based Interactive Resume built with HTML & CSS,allowing users to showcase their skills dynamically ."
        demoLink="https://vercel.com/erum-saeed-88s-projects/dynamic-resume-builder"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/dynamic-resume-builder" 
      />

      {/* Project Card 8 */}
      <ProjectCard
        title="Project 8: SoftLand Website Landing-page"
        main="A React.js based animated website...!"
        demoLink="https://stupendous-babka-a83b84.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/softland-landingpage.git" 
      />

      {/* Project Card 9 */}
      <ProjectCard
        title="Project 9: Expence Tracker App"
        main="A React.js based app...!"
        demoLink="https://dynamic-youtiao-08870d.netlify.app/"  
        sourceCodeLink="https://github.com/Erum-Saeed-88/expence-tracker.git" 
      />


    </div>
    </div>
  )
}