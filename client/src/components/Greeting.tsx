interface GreetingProps {
  name: string
}

function Greeting({ name }: GreetingProps) {
  return <h1>Welcome, {name}!</h1>
}

export default Greeting
