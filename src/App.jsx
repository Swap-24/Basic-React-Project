import React, {useState} from 'react';


const App = () => {

   const [title, setTitle] = useState('')
  
    const [content, setContent] = useState('')
  
    const[task, setTask] = useState([])
  
       const submitHandler = (e)=>{
        e.preventDefault();
        const newTask = [...task]
        newTask.push({title, content})
        setTask(newTask)
        setTitle('')
        setContent('')
    
  }

  const deleteHandler = (idx)=>{
    const newTask = [...task]
    newTask.splice(idx, 1)
    setTask(newTask)
  }

  return (
    <div className='bg-gray-950 min-h-screen text-amber-50 text-2xl lg:flex lg:overflow-hidden lg:h-screen'>
      
      
      <form
  className="p-10 flex flex-col gap-5 items-start w-full lg:flex-1"
  onSubmit={(e)=>submitHandler(e)}
>
    <h1 className="text-4xl font-semibold">Add New Note</h1>
  <input
    className="my-5 p-5 border-2 rounded w-full font-medium"
    type="text"
    placeholder="Enter Notes Heading"
    value={title}
    onChange={(e)=>{setTitle(e.target.value)}}
  />

  <textarea
    className="p-5 border-2 rounded h-52 w-full resize-none no-scrollbar"
    placeholder="Enter Notes Content"
    value={content}
    onChange={(e)=>{setContent(e.target.value)}}
    
  />

  <button className="p-2 bg-amber-50 text-gray-950 border-2 rounded-2xl hover:bg-gray-300 w-full content-start">
    Add Note
  </button>
</form>

      <div className='p-10 lg:flex-2 flex flex-wrap gap-7 lg:overflow-y-scroll no-scrollbar lg:border-l-2 content-start'>
          <h1 className='pl-5 w-full text-4xl font-semibold'>Your Notes</h1>
          {task.map(function(item, index){
            return (
              <div className="h-60 w-52 flex flex-col items-start rounded-2xl bg-cover justify-between bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] pt-10 ml-4" key={index}>
                <div className='w-full'>
                <h2 className='text-lg font-extrabold text-black pl-5 wrap-break-word w-full  '>{item.title}</h2>
                <p className='pl-5 mt-3 text-sm text-gray-900 wrap-break-word w-full'>{item.content}</p>
                </div>
                <button onClick= {() => deleteHandler(index)} className='bg-red-400 w-20  relative bottom-2 left-17.5 rounded-xl text-lg hover:bg-red-500 active:bg-red-800 '>Delete</button>
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default App