import { useState } from "react";

interface Person {
  name: string;
  age: number;
  isMarried: boolean;
}

const Person = (props: Person) => {
  const [personBio, setPersonBio] = useState<string | null>(null);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPersonBio(event.target.value);
  };
  return (
    <>
      <p>Name:{props.name}</p>
      <p>age:{props.age}</p>
      <p>is he Marries:{props.isMarried}</p>
      <p>
        {props.name} Bio is :{!personBio ? "not available" : personBio}
      </p>
      <input onChange={handleChange}></input>
    </>
  );
};

export default Person;
