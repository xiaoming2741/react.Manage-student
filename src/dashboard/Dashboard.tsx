import Header from "./detail/Header";
import Sidebar from "./detail/Sidebar";
import List from "./detail/List";

function Dashboard() {
    return (
        <div className='dashboard-content'>
            <Sidebar />
            <div style={{width:'100%'}}>
                <Header />
                <List />
            </div>
        </div>
    )
}

export default Dashboard;