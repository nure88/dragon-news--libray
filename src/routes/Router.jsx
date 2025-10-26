import React from 'react'
import { createBrowserRouter } from 'react-router'

const Router = createBrowserRouter([
    {
        path: "/",
        element: <h2>Home Layout</h2>
    },
    {
        path: '/auth',
        elementL: <h2>Authentication Layout</h2>
    },
     {
        path: '/news',
        elementL: <h2>News Layout</h2>
    }
])

export default Router