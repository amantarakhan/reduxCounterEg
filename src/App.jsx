import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from './redux/counterSlice';

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const btnBase =
    'px-5 py-2 text-base font-semibold rounded-md text-white cursor-pointer transition-opacity hover:opacity-85';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white px-12 py-10 rounded-xl shadow-lg text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Counter</h1>
        <div className="text-6xl font-bold text-gray-900 my-6">{count}</div>
        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={() => dispatch(decrement())}
            className={`${btnBase} bg-gray-900`}
          >
            -
          </button>
          <button
            onClick={() => dispatch(increment())}
            className={`${btnBase} bg-gray-900`}
          >
            +
          </button>
          <button
            onClick={() => dispatch(reset())}
            className={`${btnBase} bg-gray-500`}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
