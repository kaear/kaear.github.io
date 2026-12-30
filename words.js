

const me = {
  hello: `Hi I'm Kay!`,
  intro: `I'm a computer science student at UC Irvine specializing in intelligent systems. I like art and want to write code that helps people.`,

  hint: `Psst: move your mouse over this page, or press and hold on a phone. A photo I took is hiding underneath.`,

  // The big bunny tells a story, one line per tap
  bunnySays: [
    `Tap me for a story!`,
    `Kay studied computer science by day.`,
    `Then came a class about people and computers.`,
    `Kay thought: I want to code to help people.`,
    `So one bright morning, Kay packed a basket of ideas.`,
    `Scroll down, and we'll walk there together.`,
  ],

  chapters: [

    {
      name: `About`,          // the word on the button
      title: `How it began`,  // the big heading
      picture: `bunny-reading.png`,  // any file in the pictures folder
      text: `I'm based in San Francisco, and I graduate from UC Irvine in June 2027. A human-computer interaction class there is what made me want to code to help people. These are the tools in my basket:`,
      tags: [`Python`, `SQL`, `JavaScript`, `HTML and CSS`, `C++`],
      next: `But ideas are only seeds, so I started planting them.`,  // the line that leads to the next chapter
    },

    {
      name: `Projects`,
      title: `What I grew`,
      picture: `bunny-garden.png`,
      text: `Every project here started with a small problem.`,
      cards: [

        // ---- one card starts here ----
        {
          title: `GlowFind`,
          picture: `flower.png`,
          once: `finding one beauty product meant searching store after store.`,
          so: `I built a search engine. Type "oat cream" and it shows matches from 25 stores, about 6,100 products.`,
          end: `building the index just once cut search time from about 110 ms to 1 ms.`,
          tags: [`Python`, `Flask`, `SQLite`, `Tableau`],
          links: {
            "Code": `https://github.com/kaear/glowfind`,
            "Price dashboard": `https://public.tableau.com/app/profile/karen.ear/viz/GlowFindBeautyPrices/Dashboard`,
          },
        },
        // ---- one card ends here (copy from start to end to add another) ----

        {
          title: `What makes SFO flights late?`,
          picture: `cloud-and-sun.png`,
          once: `flights kept leaving San Francisco late. Was it the fog?`,
          so: `I matched 184,363 departures to airport weather.`,
          end: `fog was linked to a small rise. The big jump, from 17.1% late to 31.6%, came in spring 2026, when a runway closed and new landing limits began.`,
          tags: [`Python`, `PostgreSQL`, `scikit-learn`, `Streamlit`],
          links: {
            "Live dashboard": `https://sfo-flight-delays.streamlit.app/`,
            "Code": `https://github.com/kaear/SFO-Flight-Delays`,
          },
        },

        {
          title: `Phishing awareness tutor`,
          picture: `fish.png`,
          once: `a sneaky email could fool almost anyone.`,
          so: `I made a web game with 10 emails. Players decide which are fake and explain why.`,
          end: `an AI gives feedback on their reasoning, not just their answer.`,
          tags: [`FastAPI`, `JavaScript`, `PostgreSQL`, `Gemini API`],
          links: { "Code": `https://github.com/kaear/Phishing-Tutor` },
        },

        {
          title: `Teaching an AI to jump`,
          picture: `mushroom.png`,
          once: `there was an AI player that didn't know how to jump.`,
          so: `my team trained it on a Geometry Dash-style game. I worked on the game, the level generator, a rule-based player and the visuals.`,
          end: `we tested whether starting with easy levels teaches it better than starting with hard ones.`,
          tags: [`Python`, `Reinforcement learning`, `Gymnasium`],
        },

      ],
      next: `A garden is better with company.`,
    },

    {
      name: `Experience`,
      title: `Where I lent a paw`,
      picture: `bunny-friends.png`,
      text: `The places and people I've helped along the way, from the beginning.`,
      cards: [
        {
          title: `Volunteer`,
          when: `July 2020 to now`,
          text: `Project Open Hand, San Francisco. I serve meals at centers across the city and pack groceries.`,
        },
        {
          title: `Secretary and events coordinator`,
          when: `January 2026 to now`,
          text: `Women in Cybersecurity.`,
        },
        {
          title: `Treasurer`,
          when: `January 2026 to now`,
          text: `Delta Lambda Chi sorority, Irvine.`,
        },
        {
          title: `Accessibility research assistant`,
          when: `July to October 2026`,
          text: `DATA / PARC at UC Irvine, with CRA-E. I gathered the accessibility reports (VPATs and ACRs) that companies publish about their products.`,
        },
      ],
      next: `And then the path led somewhere new.`,
    },

    {
      name: `Contact`,
      title: `The next chapter`,
      picture: `bunny-painting-palace.png`,
      text: `This one isn't written yet. I'm looking for a summer 2027 internship, and maybe you're in the story. Come say hi.`,
      links: {
        "Email": `mailto:kayyy.ear@gmail.com`,
        // "LinkedIn": `https://www.linkedin.com/in/your-name`,
        // "Resume": `resume.pdf`,
        "GitHub": `https://github.com/kaear`,
        "Tableau": `https://public.tableau.com/app/profile/karen.ear`,
      },
    },

  ],
};
