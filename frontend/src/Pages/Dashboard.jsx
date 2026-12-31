import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <main className="min-h-[calc(100vh-112px)] w-full max-w-full overflow-x-hidden pb-20 pt-4">
            {/* Notification Popup */}
            <div className="fixed top-20 right-10 w-80 bg-white shadow-xl rounded-xl hidden">
                <div className="bg-teal-700 text-white px-4 py-2 rounded-t-xl font-semibold flex justify-between">
                    <span>🔔 Notifications</span>
                    <button>&times;</button>
                </div>

                <ul className="p-4 space-y-2 text-sm">
                    <li>New order received</li>
                    <li>User registration pending</li>
                    <li>Payment updated</li>
                </ul>
            </div>

            {/* Widgets Section */}
            <div className="mt-4 md:mt-6">
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">                    
                    <div onClick={() => navigate("/dashboard/registerbook")} title="Total Registered Users" className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md md:p-6">
                        <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700"><i className="fas fa-users"></i></div>
                        <h3 className="text-sm font-semibold text-slate-500">Total Users</h3>
                        <p className="mt-1 text-2xl font-bold text-slate-900">0</p>
                    </div>
                    <div onClick={() => navigate("/dashboard/ledger")} title="Total Dues on Market" className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md md:p-6">
                        <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-700"><i className="fas fa-book"></i></div>
                        <h3 className="text-sm font-semibold text-slate-500">Ledger</h3>
                        <p className="mt-1 text-2xl font-bold text-slate-900">₹0</p>
                    </div>
                    <div onClick={() => navigate("/dashboard/purchase-sale?tab=sell")} title="Today's Total Sale" className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md md:p-6">
                        <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><i className="fas fa-chart-line"></i></div>
                        <h3 className="text-sm font-semibold text-slate-500">Sales</h3>
                        <p className="mt-1 text-2xl font-bold text-slate-900">₹0</p>
                    </div>
                    <div onClick={() => navigate("/dashboard/analytics")} title="Monthly Performance" className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-md md:p-6">
                        <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-violet-700"><i className="fas fa-chart-bar"></i></div>
                        <h3 className="text-sm font-semibold text-slate-500">Performance</h3>
                        <p className="mt-1 text-2xl font-bold text-slate-900">0%</p>
                    </div>
                </div>
            </div>

            {/* ===== COMPLAINTS & NEWS ===== */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_35px_rgba(15,23,42,.06)]">
                    <div className="border-b border-slate-100 px-5 py-4 font-bold text-slate-900">User Complaints</div>
                    <div className="p-4">
                        <table className="w-full text-center text-sm">
                            <thead className="bg-emerald-50/70 text-slate-600">
                                <tr>
                                    <th className="rounded-l-lg p-3">User ID</th>
                                    <th className="rounded-r-lg p-3">Complaint</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colSpan="2" className="p-8 text-slate-400">No complaints available.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_35px_rgba(15,23,42,.06)]">
                    <h2 className="border-b border-slate-100 px-5 py-4 font-bold text-slate-900">News & Updates</h2>
                    <div className="p-5">
                        <ul className="space-y-4 text-sm text-slate-600">
                            <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500"></span>New medicine stock arriving next week.</li>
                            <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-400"></span>Annual audit scheduled for September.</li>
                            <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500"></span>Staff meeting on Friday at 5 PM.</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Sign-in Data Section */}
            {/* <div className="signin-overview" id="signinData" style="display: none;">
                <h2><u>Storage Info</u></h2>
                <div style="gap: 5px; align-items: center;">
                    <button onclick="clearStorage()" className="btn">Clear storage</button>
                    <button onclick="deleteSelectedData()" className="btn">Delete Data</button>
                    <div><input type="text" id="shopNameSearch" style="padding: 0px 25px 0px 4px;" placeholder="Search by Shop Name" oninput="filterByShopName()"><i className="fas fa-search" style="margin-left: -25px;"></i></div>
                </div>
                <div id="storage-info" style="margin-top: 20px; color: #333;">
                    <div className="storage-table-container">
                        <table className="storage-table">
                            <thead>
                                <tr>
                                    <th>Select</th>
                                    <th>User ID</th>
                                    <th>Shop Name</th>
                                    <th>Mobile No.</th>
                                    <th>Password</th>
                                    <th>Registered?</th>
                                </tr>
                            </thead>
                            <tbody id="storage-table-body">
                            </tbody>
                        </table>
                    </div>
                </div>
            </div> */}

            {/* Products Section */}
            {/* <div className="products-overview" id="products">
                <h2><u>Products</u></h2>
                Search Box only
                <div>
                    <button onclick="addProduct()" className="btn">Add Products</button> <button onclick="clearStorage()" className="btn">Clear storage</button> <button onclick="removeSelectedProducts()" className="btn">Delete Data</button>
                    <div>
                        <input type="text" id="productsNameSearch" title="Search....." placeholder="Search Products...." />
                        <i className="fas fa-search"></i>
                    </div>
                </div>

                <div id="products-info">
                    <div className="storage-table-container">
                        <table className="storage-table">
                            <thead>
                                <tr>
                                    <th>Sl no.</th>
                                    <th>Product Name</th>
                                    <th>Company Name <i className="fas fa-filter" id="companyFilterIcon"></i>
                                        <select id="companyFilter">
                                            <option value="all">All</option>
                                        </select>
                                    </th>
                                    <th>Quantity</th>
                                    <th>Batch No.</th>
                                    <th>MRP</th>
                                    <th>Exp Date</th>
                                    <th>Trade Price</th>
                                </tr>
                            </thead>
                            <tbody id="products-table-body">
                            </tbody>
                        </table>
                    </div>
                </div>
            </div> */}

            {/* Order Section */}
            {/* <div id="orderSection">
                <h2 className="text-center mb-4">📦 Order Management</h2>
                Order Tabs
                <ul className="nav nav-tabs mb-3" id="orderTabs">
                    <li className="nav-item">
                        <a className="nav-link active" data-bs-toggle="tab" href="#placeOrder">Place Order</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" data-bs-toggle="tab" href="#showOrder">Show Order</a>
                    </li>
                </ul>
                <div className="tab-content">
                    Order Section
                    <div className="tab-pane fade show active" id="placeOrder">
                        <h4 className="mb-3">Place Orders</h4>   
                        Order Type Selector
                        <select id="orderType" className="form-select">
                            <option value="select">Select type</option>
                            <option value="sale">Sale</option>
                            <option value="purchase">Purchase</option>
                        </select>
                        Sale Form
                        <div id="saleEntryForm">
                            Header Fields
                            <div>
                                Left Side
                                <div>
                                    <label>Name:</label>
                                    <input type="text" id="shopName" />
                                    <br />
                                    <label>Address:</label>
                                    <input type="text" id="address" />
                                </div>
                                Right Side
                                <div>
                                    <label>Date:</label>
                                    <input type="text" id="currentDate" />
                                    <br />
                                    <label>Bill No.:</label>
                                    <input type="text" id="billNo" />
                                </div>
                            </div><br />
                            
                            Product Table
                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Pack</th>
                                        <th>Qty</th>
                                        <th>Free</th>
                                        <th>Batch</th>
                                        <th>MRP</th>
                                        <th>DIS%</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>
                                <tbody id="orderTableBody">
                                    <!-- JS will insert 50 rows here -->
                                </tbody>
                            </table>

                            <button className="btn btn-success">Submit</button>
                        </div> */}

                        {/* <!-- Purchase Content -->
                        <div id="purchaseContent" style="display:none; margin-top: 20px;">
                            <h5>📥 Purchase Order Form</h5>
                            <p>Purchase order form content goes here...</p>
                        </div> */}
                    {/* </div>
                </div> */}
                {/* <!-- Show Order Section -->
                <div className="tab-pane fade" id="showOrder">
                    <h4 className="mb-3">Show Orders</h4>

                    <div id="companyOrderContent" style="margin-top: 20px;">
                        <!-- Dynamic content will load here -->
                    </div>
                </div> */}
            {/* </div> */}
        </main>
    );
}