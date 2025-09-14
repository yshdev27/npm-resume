#!/usr/bin/env node

import chalk from "chalk";
import boxen from "boxen";
import figlet from "figlet";
import inquirer from "inquirer";
import ora from "ora";
import minimist from "minimist";

const args = minimist(process.argv.slice(2));

// Fun easter egg for anyone curious enough to check
if (args.funfact) {
  console.log(chalk.magenta("Fun Fact: I am extraordinarily tall at 6'3 to be precise"));
  process.exit(0);
}

// My personal information and experience
const resumeData = {
  name: "Yash Gupta",
  title: "Full Stack Developer",
  subtitle: "React, Next.js, Java, Typescript",
  
  experience: [
    {
      year: "2025",
      description: "Built Fitness App (React Native frontend + Node backend, real-time tracking)"
    },
    {
      year: "2024", 
      description: "Developed entire scalable backend for a car rental platform (Node.js, MongoDB, REST APIs)"
    },
    {
      year: "2024",
      description: "Freelance projects in backend-heavy systems with scalable APIs"
    }
  ],
  
  skills: [
    "React", "Next.js", "TypeScript", "Node.js", 
    "Java", "SQL", "MongoDB"
  ],
  
  education: "B.E. in Electronics and Power Engineering",
  
  interests: ["Doodling", "Languages", "Philosophy"],
  
  contact: {
    email: "gyash21@gmail.com",
    github: "https://github.com/yshdev27",
    linkedin: "https://linkedin.com/in/gyash21",
    portfolio: "https://gyash.me/"
  }
};

// Format the complete resume with clean styling
function formatFullResume() {
  const divider = chalk.gray("─".repeat(60));
  
  let resume = `
${chalk.bold.cyan("👨‍💻 " + resumeData.name)}
${chalk.gray(resumeData.title + " | " + resumeData.subtitle)}

${divider}

${chalk.bold.yellow("EXPERIENCE")}
${resumeData.experience.map(exp => 
  `${chalk.bold(exp.year)} — ${exp.description}`
).join('\n')}

${divider}

${chalk.bold.green("TECHNICAL SKILLS")}
${resumeData.skills.join(' • ')}

${divider}

${chalk.bold.blue("EDUCATION")}
${resumeData.education}

${divider}

${chalk.bold.magenta("INTERESTS")}
${resumeData.interests.join(' • ')}

${divider}

${chalk.bold.red("CONTACT")}
${chalk.blue("📧 Email:")} ${resumeData.contact.email}
${chalk.green("💻 GitHub:")} ${resumeData.contact.github}
${chalk.cyan("🔗 LinkedIn:")} ${resumeData.contact.linkedin}
${chalk.magenta("🌐 Portfolio:")} ${resumeData.contact.portfolio}

${divider}
`;

  return resume;
}

// Individual sections for when someone wants to browse interactively
const sections = {
  Experience: `
${chalk.bold("Experience:")}
${resumeData.experience.map(exp => 
  `${exp.year} — ${exp.description}`
).join('\n')}
`,

  Skills: `
${chalk.bold("Skills:")}
${resumeData.skills.join(' | ')}
`,

  Education: `
${chalk.bold("Education:")}
${resumeData.education}
`,

  Interests: `
${chalk.bold("Interests:")}
${resumeData.interests.join(' | ')}
`,

  Contact: `
${chalk.bold("Contact Me:")}
${chalk.blue("📧 Email:")} ${resumeData.contact.email}
${chalk.green("💻 GitHub:")} ${resumeData.contact.github}
${chalk.cyan("🔗 LinkedIn:")} ${resumeData.contact.linkedin}
${chalk.magenta("🌐 Portfolio:")} ${resumeData.contact.portfolio}
`
};

// Generate the ASCII art header and handle the display logic
figlet(resumeData.name, (err, data) => {
  if (err) {
    console.log("Error generating banner");
    return;
  }

  console.log(chalk.cyan(data));
  console.log(chalk.gray(resumeData.title + " | " + resumeData.subtitle + "\n"));

  if (args.interactive) {
    // Show interactive menu for section-by-section browsing
    inquirer.prompt([
      {
        type: "list",
        name: "section",
        message: "What would you like to view?",
        choices: ["Full Resume", "Experience", "Skills", "Education", "Interests", "Contact"]
      }
    ]).then(answers => {
      const spinner = ora("Fetching resume...").start();

      setTimeout(() => {
        spinner.succeed("Here you go!\n");

        if (answers.section === "Full Resume") {
          console.log(
            boxen(formatFullResume(), { padding: 1, margin: 1, borderStyle: "round", borderColor: "cyan" })
          );
        } else {
          console.log(
            boxen(sections[answers.section], { padding: 1, margin: 1, borderStyle: "round", borderColor: "cyan" })
          );
        }
      }, 1000);
    });
  } else {
    // Default behavior: show complete resume
    const spinner = ora("Loading resume...").start();
    
    setTimeout(() => {
      spinner.succeed("Welcome to my resume!\n");
      
      console.log(
        boxen(formatFullResume(), { 
          padding: 1, 
          margin: 1, 
          borderStyle: "round", 
          borderColor: "cyan",
          title: "📄 Resume",
          titleAlignment: "center"
        })
      );
      
      console.log(chalk.gray("\nTip: Use --interactive flag for menu mode"));
      console.log(chalk.gray("Tip: Use --funfact flag for a fun fact"));
    }, 1000);
  }
});
