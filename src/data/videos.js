/* Curated engineering YouTube videos by subject */

export const SUBJECTS = [
  { id: 'maths', label: 'Mathematics', description: 'Calculus, Linear Algebra, Differential Equations' },
  { id: 'physics', label: 'Physics', description: 'Mechanics, Electromagnetism, Thermodynamics' },
  { id: 'cs', label: 'Computer Science', description: 'Algorithms, Data Structures, Programming' },
  { id: 'circuits', label: 'Circuits & Electronics', description: 'Circuit analysis, Digital logic, Analog' },
  { id: 'mechanical', label: 'Mechanical', description: 'Statics, Dynamics, Materials, Fluid Mechanics' },
  { id: 'signals', label: 'Signals & Systems', description: 'Transform, Control Systems, Communications' },
];

export const VIDEOS = {
  maths: [
    { id: '1', title: 'Calculus - The Big Picture', videoId: 'WUvTyaaNkzM', channel: '3Blue1Brown' },
    { id: '2', title: 'Essence of Linear Algebra', videoId: 'fNk_zzaMoSs', channel: '3Blue1Brown' },
    { id: '3', title: 'Calculus: Derivatives', videoId: '5yfj5nZ8uSk', channel: '3Blue1Brown' },
  ],
  physics: [
    { id: '4', title: 'Motion in a Straight Line', videoId: 'kKKM8Y-u7Gs', channel: 'CrashCourse' },
    { id: '5', title: 'Newton\'s Laws', videoId: 'qu_P4lbmV_I', channel: 'Khan Academy' },
    { id: '6', title: 'Work and Energy', videoId: 'Skm5bt6UAe4', channel: 'Khan Academy' },
  ],
  cs: [
    { id: '7', title: 'Data Structures & Algorithms', videoId: '8hly31xKli0', channel: 'freeCodeCamp' },
    { id: '8', title: 'Algorithms Explained', videoId: 'RBSGKlAvoiM', channel: 'Abdul Bari' },
    { id: '9', title: 'Python for Beginners', videoId: '_uQrJ0TkZlc', channel: 'Programming with Mosh' },
  ],
  circuits: [
    { id: '10', title: 'Electricity Basics', videoId: 'js7Q-r7G9ug', channel: 'Khan Academy' },
    { id: '11', title: 'Digital Logic Gates', videoId: 'JQBRzsPh6m4', channel: 'CrashCourse' },
    { id: '12', title: 'Ohm\'s Law', videoId: 'HsLLq6Rm5tU', channel: 'The Engineering Mindset' },
  ],
  mechanical: [
    { id: '13', title: 'Statics Introduction', videoId: 'XQAzhk6Wx_c', channel: 'Jeff Hanson' },
    { id: '14', title: 'Dynamics - Kinematics', videoId: 'py3OoaHAK-Q', channel: 'Jeff Hanson' },
    { id: '15', title: 'Engineering Materials', videoId: 'sk1k_lyk7FU', channel: 'Lesics' },
  ],
  signals: [
    { id: '16', title: 'Laplace Transform', videoId: 'ZGPtPkTft8g', channel: 'MIT OpenCourseWare' },
    { id: '17', title: 'Fourier Transform Explained', videoId: 'spUNpyF58BY', channel: '3Blue1Brown' },
    { id: '18', title: 'Control Systems Basics', videoId: 'hUEs6xQ6pRw', channel: 'Brian Douglas' },
  ],
};
