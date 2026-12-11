
import Card from './assets/card';

const App = () => {
  const user='raj'
  return (
    <>
      <div>
        <div className="card">
          <h1>Hi Raj {user}</h1>
          <h3>
             Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam, aliquam.
          </h3>
        </div>
      </div> 

      <Card />
    </>
  );
};

export default App;
