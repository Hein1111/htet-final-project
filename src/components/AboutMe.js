import React from 'react';
import profilePic from '../assets/profile.jpg';

const AboutMe = () => {
  return (
    <section className="my-12 text-center flex flex-col items-center">

      {/* Profile Image */}
      <img
        src={profilePic}
        alt="Profile"
        className="w-40 h-40 rounded-full object-cover shadow-lg border-4 border-blue-500 mb-6"
      />

      {/* Title */}
      <h2 className="text-3xl font-semibold text-blue-600">
        About Me
      </h2>

      {/* Description */}
      <p className="text-lg mt-6 max-w-xl">
        I am Hein Htet, a beginner web developer learning React and Tailwind CSS.
      </p>

    </section>
  );
};

export default AboutMe;