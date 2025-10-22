import { useState } from "react";

export enum Countries {
  Brazil = "Brazil",
  France = "France",
  India = "India",
}

interface Props {
  name: string;
  age: number;
  isMarried: boolean;
  Country?: Countries;
}

const User = (props: Props) => {
  const [personBio, setPersonBio] = useState<string | null>(null);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPersonBio(event.target.value);
  };
  return (
    <>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Is married: {props.isMarried ? "Yes" : "No"}</p>
      <p>
        {props.name} Bio is: {!personBio ? "not available now" : personBio}
      </p>
      <p>Country name is {props.Country}</p>
      <input onChange={handleChange} />
    </>
  );
};

export default User;
