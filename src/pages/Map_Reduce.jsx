import React, { useState } from 'react';

const Map_Reduce = () => {
  const [arr, setArr] = useState([]);
  const [input, setInput] = useState('');
  const [mapResult, setMapResult] = useState([]);
  const [filterResult, setFilterResult] = useState([]);
  const [reduceResult, setReduceResult] = useState(null);
    
    const handelReset=()=>{
      setArr([]);
      setMapResult([]);
      setFilterResult([]);
      setReduceResult(null);
    };
  const handlePush = () => {
    // const num = parseInt(input);
    // if (!isNaN(num)) {
    //   setArr(prev => [...prev, num]);
    //   setInput('');
    // }
    const arr1=Math.floor(Math.random()*100);
    const num=[...arr,arr1];
    setArr(num);
  };

  const handleMap = () => {
    setMapResult(arr.map(num => num * 2));
  };

  const handleFilter = () => {
    const result = arr.filter(num => num > 5).map(num => num * 5);
    setFilterResult(result);
  };

  const handleReduce = () => {
    const result = arr.reduce((acc, num) => acc + num, 0);
    setReduceResult(result);
  };

  return (
    <div className="bg-gray-900 text-white p-6 min-h-screen">
      <h2 className="text-2xl mb-4 font-bold">Array Manipulation with Random Number</h2>

      {/* Input section */}
      <div className="mb-6 flex gap-4 items-center">
        {/* <input
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter a number"
          className="p-2 rounded-md bg-white text-black"
        /> */}
        <button onClick={handlePush} className="bg-yellow-500 px-4 py-2 rounded-md">
          Push
        </button>
        <button onClick={handleMap} className="bg-blue-500 px-4 py-2 rounded-md">
          Map
        </button>
        <button onClick={handleFilter} className="bg-green-500 px-4 py-2 rounded-md">
          Filter
        </button>
        <button onClick={handleReduce} className="bg-purple-600 px-4 py-2 rounded-md">
          Reduce Sum
        </button>
        <button onClick={handelReset} className="bg-purple-600 px-4 py-2 rounded-md">
          Reset
        </button>
      </div>

      {/* Array display */}
      <div className="mb-4">
        <strong>Original Array:</strong> {JSON.stringify(arr)}
      </div>

      {/* Results */}
      <div className="mb-4">
        <strong>Mapped (×2):</strong> {JSON.stringify(mapResult)}
      </div>
      <div className="mb-4">
        <strong>Filtered (5 ×5):</strong> {JSON.stringify(filterResult)}
      </div>
      <div className="mb-4">
        <strong>Reduced (Sum):</strong> {reduceResult !== null ? reduceResult : 'No result yet'}
      </div>
    </div>
  );
};

export default Map_Reduce;
