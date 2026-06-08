import { useState, useEffect } from "react";
import api from "./services/api";

function Task() {

    const [title, setTitle] =
        useState("");

    const [description,
        setDescription] =
        useState("");

    const [dueDate,
        setDueDate]
        =
        useState("");

    const [tasks,
        setTasks] =
        useState([]);



    const [page,
        setPage]
        =
        useState(
            1
        );

    const [editId,
        setEditId] =
        useState(null);

    const [showTotal,
        setShowTotal]
        =
        useState(
            false
        );

    const [showTasks,
        setShowTasks]
        =
        useState(
            false
        );

    const [search,
        setSearch]
        =
        useState("");

    const [filter,
        setFilter]
        =
        useState(
            "all"
        );
   

    const [sort, setSort] = useState("asc");

    const completed =

        tasks.filter(
            t =>
                t.isCompleted
        ).length;

    const pending =

        tasks.length
        -
        completed;

    

    const getTasks =
        async () => {

            try {

                const res =
                    await api.get(
                        "/task"
                    );

                setTasks(
                    res.data
                );

            }

            catch {

                alert(
                    "Cannot load tasks"
                );

            }

        };

    useEffect(() => {

        getTasks();

    }, []);

    const createTask =
        async () => {

            try {

                await api.post(
                    "/task",
                    
                        {
                        title,
                        description,
                        dueDate,
                        isCompleted: false
                    }
                    
                );

                alert(
                    "Task Created"
                );

                setTitle("");
                setDescription("");

                getTasks();

            }

            catch {

                alert(
                    "Error"
                );

            }

        };

    const deleteTask =
        async (id) => {

            try {

                await api.delete(
                    `/task/${id}`
                );

                alert(
                    "Task Deleted"
                );

                getTasks();

            }

            catch {

                alert(
                    "Delete Error"
                );

            }

        };
    const updateTask =
        async (id) => {

            try {

                await api.put(
                    `/task/${id}`,
                    {
                        title,
                        description,
                        isCompleted:

                            tasks.find(
                                t =>
                                    t.id === id
                            )
                                ?.isCompleted
                    }
                );

                alert(
                    "Task Updated"
                );

                setEditId(
                    null
                );

                setTitle("");
                setDescription("");

                getTasks();

            }

            catch {

                alert(
                    "Update Error"
                );

            }

        };
    const completeTask =
        async (task) => {

            try {

                await api.put(

                    `/task/${task.id}`,

                    {

                        id:
                            task.id,

                        title:
                            task.title,

                        description:
                            task.description,

                        dueDate:
                            task.dueDate,

                        isCompleted:
                            !task.isCompleted

                    }

                );

                const updated =

                    tasks.map(
                        t =>

                            t.id === task.id

                                ?

                                {

                                    ...t,

                                    isCompleted:
                                        !t.isCompleted

                                }

                                :

                                t
                    );

                setTasks(
                    updated
                );

                alert(
                    "Task Completed"
                );

            }

            catch {

                alert(
                    "Complete Error"
                );

            }

        };

    const filteredTasks =

        tasks

            .filter(
                t =>

                    t.title

                        .toLowerCase()

                        .includes(
                            search
                                .toLowerCase()
                        )

            )

            .filter(
                t =>

                    filter === "all"

                    ||

                    filter === "completed"
                    &&
                    t.isCompleted

                    ||

                    filter === "pending"
                    &&
                    !t.isCompleted

            )

            .sort(
                (a, b) =>

                    sort === "asc"

                        ?

                        a.title.localeCompare(
                            b.title
                        )

                        :

                        b.title.localeCompare(
                            a.title
                        )

        );
    const perPage =
        3;

    const start =

        (
            page
            -
            1
        )

        *
        perPage;

    const paginatedTasks =

        filteredTasks

            .slice(

                start,

                start
                +
                perPage

            );
    return (

        <div>

            <div className="navbar">

                <div className="logo">
                    Task Manager
                </div>

                <input
                    className="navSearch"
                    placeholder="Search Task"
                    value={search}
                    onChange={(e) =>
                        setSearch(
                            e.target.value
                        )
                    }
                />

                <div className="rightNav">

                    <button
                        className="totalBtn"
                        onClick={() =>
                            setShowTotal(
                                !showTotal
                            )
                        }
                    >
                        Total
                    </button>

                    <button
                        className="logout"
                        onClick={() => {

                            localStorage.removeItem(
                                "token"
                            );

                            window.location.reload();

                        }}
                    >
                        Logout
                    </button>

                </div>

            </div>

            {

                showTotal

                &&

                <div
                    className=
                    "totalBox"
                >

                    <p>

                        Total:
                        {tasks.length}

                    </p>

                    <p>

                        Completed:
                        {completed}

                    </p>

                    <p>

                        Pending:
                        {pending}

                    </p>

                </div>

            }

           

            <br /><br />

           
            <br /><br />

            <input
                value={title}
                placeholder=
                "Title"

                onChange={
                    e =>
                        setTitle(
                            e.target.value
                        )
                }
            />

            <br /><br />

            <input
                value={description}

                placeholder=
                "Description"

                onChange={
                    e =>
                        setDescription(
                            e.target.value
                        )
                }
            />

            <br /><br />

            <input
                type=
                "date"

                value={
                    dueDate
                }

                onChange={
                    e =>
                        setDueDate(
                            e.target.value
                        )
                }
            />

            <br /><br />

            <div
                className=
                "centerBtn"
            >

                <button

                    className=
                    "createBtn"

                    onClick={
                        editId
                            ?

                            () => updateTask(
                                editId
                            )

                            :

                            createTask
                    }

                >

                    {

                        editId

                            ?

                            "Update"

                            :

                            "Create"

                    }

                </button>

            </div>

            <br />

            <div
                className=
                "centerBtn"
            >

                <button

                    className=
                    "showBtn"

                    onClick={
                        () => {

                            setShowTasks(
                                true
                            );

                            
                        }
                    }

                >

                    Show Tasks

                </button>

            </div>

            <hr />

            {

                showTasks

                &&

                paginatedTasks.map(

                    (t, index) =>

                        <div

                            key={index}

                            className={
                                t.isCompleted
                                    ?
                                    "task completed"
                                    :
                                    "task pending"
                            }

                        >

                            <h3>
                                {t.title}
                            </h3>

                            <p>
                                {t.description}
                            </p>

                            <p>

                                Status:

                                {
                                    t.isCompleted
                                        ?

                                        "Completed"

                                        :

                                        "Pending"

                                }

                            </p>

                            <div
                                className=
                                "taskButtons"
                            >

                                <div>

                                    <button

                                        className=
                                        "smallBtn"

                                        onClick={
                                            () => {

                                                setEditId(
                                                    t.id
                                                );

                                                setTitle(
                                                    t.title
                                                );

                                                setDescription(
                                                    t.description
                                                );

                                            }
                                        }

                                    >

                                        Edit

                                    </button>

                                    <button

                                        className=
                                        "smallBtn delete"

                                        onClick={
                                            () =>

                                                deleteTask(
                                                    t.id
                                                )

                                        }

                                    >

                                        Delete

                                    </button>

                                </div>

                                <button

                                    className=
                                    "smallBtn complete"

                                    onClick={
                                        () =>

                                            completeTask(
                                                t
                                            )

                                    }

                                >

                                    {
                                        t.isCompleted
                                            ?

                                            "Undo"

                                            :

                                            "Complete"

                                    }

                                </button>

                            </div>

                            <hr />

                        </div>

                )

            }

            {
                showTasks &&

                <div
                    className=
                    "pageButtons"
                >

                    <button

                        className=
                        "pageBtn"

                        disabled={
                            page === 1
                        }

                        onClick={
                            () =>
                                setPage(
                                    page - 1
                                )
                        }
                    >

                        Prev

                    </button>

                    <button

                        className=
                        "pageBtn"

                        disabled={
                            page >=
                            Math.ceil(
                                filteredTasks.length
                                /
                                3
                            )
                        }

                        onClick={
                            () =>
                                setPage(
                                    page + 1
                                )
                        }
                    >

                        Next

                    </button>

                </div>
            }

        </div>

    );

}

export default Task;
