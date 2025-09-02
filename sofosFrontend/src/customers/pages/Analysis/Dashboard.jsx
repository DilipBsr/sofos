import { Route, Routes } from "react-router-dom";

import Sidebar from "./components/common/Sidebar";

import OverviewPage from "./pages/OverviewPage";
import ProductsPage from "./pages/ProductsPage";
import UsersPage from "./pages/UsersPage";
import SalesPage from "./pages/SalesPage";
import OrdersPage from "./pages/OrdersPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import SettingsPage from "./pages/SettingsPage";
import RestaurantDashboard from "../../../Admin/Dashboard/RestaurantDashboard";

const Dashboard=()=>{
	return (
		<div className='flex h-screen bg-gray-900 text-gray-100 overflow-hidden'>
			{/* BG */}
			<div className='fixed inset-0 z-0'>
				<div className='absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-80' />
				<div className='absolute inset-0 backdrop-blur-sm' />
			</div>

			{/* <Sidebar /> */}
			<Routes>
				<Route path='/' element={<SalesPage />} />
				{/* <Route path='/' element={<OverviewPage />} /> */}
				<Route path='/analysis/products' element={<ProductsPage />} />
				<Route path='/analysis/users' element={<UsersPage />} />
				<Route path='/analysis/sales' element={<SalesPage />} />
				<Route path='/analysis/orders' element={<OrdersPage />} />
				<Route path='/analysis/analytics' element={<AnalyticsPage />} />
				<Route path='/analysis/settings' element={<SettingsPage />} />
			</Routes>
		</div>
	);
}

export default Dashboard;
