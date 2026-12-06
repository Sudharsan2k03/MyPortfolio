export const skillCategories = [
  {
    title: 'Frontend',
    description: 'Interactive web & cross-platform mobile interfaces',
    items: [
      { name: 'React', iconKey: 'react' },
      { name: 'React Native', iconKey: 'reactNative' },
      { name: 'Vue.js', iconKey: 'vue' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'HTML / CSS', iconKey: 'html' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
    ],
  },
  {
    title: 'Backend',
    description: 'RESTful APIs, server-side logic & frameworks',
    items: [
      { name: 'Node.js', iconKey: 'node' },
      { name: 'Express', iconKey: 'express' },
      { name: 'Python', iconKey: 'python' },
      { name: 'Frappe', iconKey: 'frappe' },
    ],
  },
  {
    title: 'Database',
    description: 'Relational and NoSQL data modeling',
    items: [
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'MariaDB', iconKey: 'mariadb' },
    ],
  },
  {
    title: 'Tools',
    description: 'Version control & collaborative workflows',
    items: [{ name: 'Git / GitHub', iconKey: 'git' }],
  },
];

export const marqueeSkills = skillCategories.flatMap((cat) => cat.items);
