import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";


import Ctotalproducts from "./components/pages/Ctotalproducts";
import Clowstockitems from "./components/pages/Clowstockitems";
import Coutofstockitems from "./components/pages/Coutofstockitems";
import Cpendingorders from "./components/pages/Cpendingorders";
import Cstockcategories from "./components/pages/Cstockcategories";


import Inventory from "./components/pages/inventory";
import Orders from "./components/pages/orders";
import Suppliers from "./components/pages/suppliers";
import Settings from "./components/pages/settings";


import Lowstockitems from "./components/pages/lowstockitems";
import RecentOrders from "./components/pages/recentorders";
import Supplierinformation from "./components/pages/supplierinformation";



import Navigation from "./components/Navigation";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
       
        <Navigation />

        
        <div className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-6 text-center">
            Stock Management Dashboard
          </h1>

          <Routes>
            
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

           
            <Route
              path="/dashboard"
              element={
                <div>
                
                  <div className="flex gap-6 mb-8">
                    <Ctotalproducts className="flex-1" title="Total Products" amount="150" />
                    <Clowstockitems className="flex-1" title="Low Stock Items" amount="12" />
                    <Coutofstockitems className="flex-1" title="Out Of Stock Items" amount="5" />
                    <Cpendingorders className="flex-1" title="Pending Orders" amount="8" />
                  </div>

                 
                  <div className="flex flex-col gap-6">
                    
                    <div className="flex gap-6">
                      <div className="flex-1">
                        <Lowstockitems />
                      </div>
                      <div className="flex-1">
                        <RecentOrders />
                      </div>
                    </div>

                   
                    <div className="flex gap-6">
                      <div className="flex-1">
                        <Cstockcategories
                          title="Stock Categories"
                          categories="electronics , apparel ,  home goods"
                        />
                      </div>
                      <div className="flex-1">
                         <Supplierinformation />

                      </div>
                    </div>
                  </div>
                </div>
              }
            />

            
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;