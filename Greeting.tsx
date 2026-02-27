import React from 'react';

// 1) Define the shape of props expected by Greeting
interface GreetingProps {
  name: string; // name must be a string
}

// 2) Use the props interface in the component
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
