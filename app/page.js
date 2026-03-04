"use client"
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useEffect } from 'react';
import ProfileCard from './_components/ProfileCard';

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const router = useRouter()
  const [isProfileVisible, setIsProfileVisible] = useState(false);

  // Sample user data (replace with actual user data)
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    photoUrl: null, // or a URL to an image: 'https://example.com/photo.jpg'
  });

  const toggleProfile = () => {
    setIsProfileVisible(!isProfileVisible);
  };

  useEffect(() => {
    getTodo()
    getUser()
  }, [])

  const getTodo = async () => {
    const res = await fetch('/api/todos')
    const data = await res.json()
    if (res.status === 401) {
      router.push("/auth/login")
      return
    }
    else {
      setTodos(data)
    }
  };

  const getUser = async () => {
    const res = await fetch("/api/user")
    const data = await res.json()
    if (res.status === 401) {
      router.push("/auth/login")
      return
    }
    setUser(data)
  }

  const handleAddTodo = async () => {
    const res = await fetch('/api/todos', {
      method: "POST",
      body: JSON.stringify({ task: newTodo })
    }
    )
    if (res.status === 401) {
      router.push("/auth/login")
      return
    }
    if (res.status === 201) {
      console.log("Todo added");
      getTodo()
    }
  };

  const handleToggleTodo = async (id) => {
    const updatedTodo = todos.find(({ _id }) =>
      _id === id
    );
    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      body: JSON.stringify({ completed: !updatedTodo.completed })
    })
    if (res.status === 401) {
      router.push("/auth/login")
      return
    }
    if (res.status === 201) {
      console.log("Todo changed");
      getTodo()
    }
  };

  const handleDeleteTodo = async (id) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    }
    )
    if (res.status === 401) {
      router.push("/auth/login")
      return
    }
    if (res.status === 204) {
      console.log("Todo deleted");
      getTodo()
    }
  };

  const startEditing = (id) => {
    setEditingId(id);
    setEditingText(todos.find(({ _id }) => _id === id).task);
  };

  const handleEditTodo = async (id) => {
    if (editingText.trim() !== '') {
      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        body: JSON.stringify({ task: editingText })
      })
      if (res.status === 401) {
        router.push("/auth/login")
        return
      }
      if (response.status === 201) {
        console.log("Todo changed");
        getTodo()
      }
      getTodo()
      setEditingId(null);
      setEditingText('');
    }
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText('');
  };

  const TickIcon = ({ completed, onClick }) => (
    <svg
      onClick={onClick}
      className={`w-6 h-6 cursor-pointer ${completed ? 'text-green-500' : 'text-gray-300 hover:text-green-400'
        }`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d={completed ? 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' : 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'}
      ></path>
    </svg>
  );

  return (<>
    <div className="flex   justify-center min-h-screen bg-gray-50">

      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <div className="flex justify-between w-full p-4 bg-white">
          <h1 className="text-3xl font-bold text-gray-800">Todo App</h1>
          <div
            onClick={toggleProfile}
            className="px-4 py-2 font-semibold  bg-gray-200 rounded-lg hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 cursor-pointer"
          >
            Profile
            {isProfileVisible && <ProfileCard user={user} />}
          </div>
        </div>
        <div className="flex space-x-4">
          <input
            type="text"
            className="w-full px-4 py-2 text-gray-700 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
            placeholder="Add a new task..."
          />
          <button
            onClick={handleAddTodo}
            className="px-6 py-2 font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add
          </button>
        </div>
        <div className="mt-6">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500">No task is present</p>
          ) : (
            <ul className="space-y-4">
              {todos.map((todo, _id) => (
                <li
                  key={todo._id}
                  className="flex items-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm transition-shadow duration-200 hover:shadow-md"
                >
                  <TickIcon completed={todo.completed} onClick={() => handleToggleTodo(todo._id)} />
                  {editingId === todo._id ? (
                    <div className="flex-grow ml-4">
                      <input
                        type="text"
                        className="w-full px-3 py-1 text-gray-700 bg-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleEditTodo(todo._id)}
                      />
                    </div>
                  ) : (
                    <span
                      className={`flex-grow ml-4 text-lg ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                        }`}
                    >
                      {todo.task}
                    </span>
                  )}
                  <div className="flex items-center ml-4 space-x-2">
                    {editingId === todo._id ? (
                      <>
                        <button
                          onClick={() => handleEditTodo(todo._id)}
                          className="px-3 py-1 text-sm font-medium text-white bg-green-500 rounded-md hover:bg-green-600"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="px-3 py-1 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEditing(todo._id)}
                          className="px-3 py-1 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTodo(todo._id)}
                          className="px-3 py-1 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div></>
  );
};
