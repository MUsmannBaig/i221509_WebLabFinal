# 🏗️ Architecture & Data Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         React Application                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              DashboardProvider (Context)                │  │
│  │                                                          │  │
│  │  • activeTimelineFilter (7/30/All Time)                │  │
│  │  • logisticsFilter (All/Delayed)                       │  │
│  │  • products (from API)                                 │  │
│  │  • isLoading, error states                            │  │
│  │  • fetchProducts, addProduct, updateProduct, delete   │  │
│  └──────────────────────────────────────────────────────────┘  │
│            ↓           ↓           ↓           ↓                │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  Router (React Router)                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│      /          /products    /products/add   /ecommerce /logistics
│      ↓          ↓            ↓               ↓          ↓        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐  ┌──────────┐┌────────┐ │
│  │Analytics │ │Products  │ │Add Prod  │  │Ecommerce││Logistics│ │
│  │Screen    │ │Screen    │ │Screen    │  │Screen   ││Screen   │ │
│  └──────────┘ └──────────┘ └──────────┘  └──────────┘└────────┘ │
│       ↓           ↓            ↓               ↓          ↓       │
│   Layout Component (Sidebar + TopBar)                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
         ↓                ↓                    ↓
    ┌─────────┐    ┌──────────────┐    ┌────────────────┐
    │Recharts │    │Lucide-React  │    │DummyJSON API   │
    │(Charts) │    │(Icons)       │    │(Products CRUD) │
    └─────────┘    └──────────────┘    └────────────────┘
```

---

## Data Flow

### 1. Timeline Filter Change
```
User clicks "30 Days" button in TopBar
          ↓
TopBar.tsx calls setTimelineFilter("30 Days")
          ↓
DashboardContext updates activeTimelineFilter
          ↓
useDashboard() hook notifies all consumers
          ↓
Components re-render with new data:
  ✓ AnalyticsScreen: KPI values & charts update
  ✓ EcommerceInsightsScreen: Data scales, text updates
  ✓ All other screens aware of filter
```

### 2. Add Product Flow
```
User fills form in AddProductScreen
          ↓
User clicks "Add Product" button
          ↓
handleSubmit() calls context.addProduct(formData)
          ↓
DashboardContext makes API call (POST /products/add)
          ↓
API returns new product
          ↓
setProducts() updates context state with new product
          ↓
All screens consuming products re-render:
  ✓ ProductsScreen: New product appears in grid
  ✓ AnalyticsScreen: New product appears in table
          ↓
Navigate back to ProductsScreen
```

### 3. Edit Product Flow
```
User clicks "Edit" button on product card
          ↓
Modal opens with form pre-filled with product data
          ↓
User modifies fields in modal
          ↓
User clicks "Save Changes"
          ↓
handleEditSave() calls context.updateProduct(id, data)
          ↓
DashboardContext makes API call (PUT /products/{id})
          ↓
setProducts() updates specific product in state
          ↓
ProductsScreen: Grid updates immediately
AnalyticsScreen: Table updates immediately
          ↓
Modal closes
```

### 4. Logistics Filter
```
User clicks "Delayed Shipments" KPI card
          ↓
onClick calls setLogisticsFilter("Delayed")
          ↓
DashboardContext updates logisticsFilter
          ↓
LogisticsScreen useMemo re-calculates filteredData
          ↓
Table re-renders with only delayed items
          ↓
User can click "All Shipments" to reset
```

---

## Component Hierarchy

```
<App>
  ├─ <DashboardProvider>
  │  ├─ <Router>
  │  │  └─ <Routes>
  │  │     └─ <Route path="/" element={<Layout>}>
  │  │        ├─ <Sidebar>
  │  │        │  └─ NavLink items
  │  │        ├─ <TopBar>
  │  │        │  └─ Timeline filter buttons
  │  │        └─ <Outlet>
  │  │           ├─ <AnalyticsScreen>
  │  │           │  ├─ KPI Cards
  │  │           │  ├─ LineChart
  │  │           │  ├─ BarChart
  │  │           │  └─ Table
  │  │           ├─ <ProductsScreen>
  │  │           │  ├─ Search form
  │  │           │  ├─ Product grid
  │  │           │  └─ Edit modal
  │  │           ├─ <AddProductScreen>
  │  │           │  └─ Form
  │  │           ├─ <EcommerceInsightsScreen>
  │  │           │  ├─ PieChart
  │  │           │  └─ BarChart
  │  │           └─ <LogisticsScreen>
  │  │              ├─ KPI Cards
  │  │              └─ Tracking table
```

---

## State Management Flow

```
┌──────────────────────────────────────┐
│     DashboardContext (Global)        │
├──────────────────────────────────────┤
│                                      │
│ activeTimelineFilter: TimelineFilter │ ← TopBar.tsx sets
│ setTimelineFilter: Function          │
│                                      │
│ logisticsFilter: LogisticsFilter     │ ← LogisticsScreen sets
│ setLogisticsFilter: Function         │
│                                      │
│ products: Product[]                  │ ← Fetched from API
│ isLoading: boolean                   │ ← API call state
│ error: string | null                 │ ← Error handling
│                                      │
│ fetchProducts: Function              │ ← Initial load + search
│ addProduct: Function                 │ ← POST to API
│ updateProduct: Function              │ ← PUT to API
│ deleteProduct: Function              │ ← DELETE from API
│                                      │
└──────────────────────────────────────┘
         ↓    ↓    ↓    ↓    ↓
    ┌─────────────────────────────────┐
    │ useDashboard() Hook Consumer    │
    │ (All screens use this)          │
    └─────────────────────────────────┘
```

---

## API Integration Layer

```
┌─────────────────────────────────────┐
│      DashboardContext.tsx           │
│   (API Call Wrapper Layer)          │
└─────────────────────────────────────┘
         ↓      ↓      ↓      ↓
    ┌────────────────────────────────┐
    │   DummyJSON API Endpoints       │
    │ https://dummyjson.com/          │
    │                                │
    │ GET  /products?limit=7         │
    │ GET  /products/search?q=       │
    │ POST /products/add             │
    │ PUT  /products/{id}            │
    │ DELETE /products/{id}          │
    └────────────────────────────────┘
         ↓      ↓      ↓      ↓
    ┌────────────────────────────────┐
    │   Local State (Context)        │
    │ (Reflects API responses)       │
    └────────────────────────────────┘
```

---

## Real-Time Sync Mechanism

```
Screen A (Analytics)
    ↓
useDashboard() subscribes to context
    ↓
Change event in DashboardContext
    ↓
useContext hook triggers re-render in Screen A
    ↓
All other screens subscribed to same context
    ↓
Screen B (Products), Screen C (Logistics) also re-render
    ↓
Data instantly synchronized across all screens
    ↓
No prop drilling needed
✅ Real-time sync achieved!
```

---

## Performance Optimizations

### useMemo Usage
```javascript
// AnalyticsScreen - prevent unnecessary recalculations
const multiplier = useMemo(() => {
  // Only recalculates when activeTimelineFilter changes
  return activeTimelineFilter === '7 Days' ? 1 : 4 : 12;
}, [activeTimelineFilter]);

// EcommerceInsightsScreen - memoize chart data
const categoryData = useMemo(() => {
  // Only recalculates when timeline filter changes
}, [activeTimelineFilter]);

// LogisticsScreen - filter data efficiently
const filteredData = useMemo(() => {
  // Only recalculates when filter changes
}, [logisticsFilter]);
```

### Re-render Prevention
- Components only re-render when their subscribed context values change
- useMemo prevents unnecessary array/object recreation
- Each screen is independent, only re-renders when relevant data changes

---

## Error Handling Flow

```
API Call Made
    ↓
Response received
    ↓
Is response OK?
    ├─ YES: Update context state, notify user
    └─ NO: Catch error, set error state
            ↓
            Show error message or retry
            ↓
            If critical: Show modal alert
```

---

## Loading States

```
Initial Load:
  ├─ isLoading = true
  ├─ Show "Loading products..." message
  └─ Once complete, display data

Search:
  ├─ isLoading = true
  ├─ Keep existing grid visible
  ├─ Make API call
  └─ Update grid with results

Add Product:
  ├─ isLoading = true
  ├─ Disable submit button, show "Adding..."
  ├─ Submit form
  └─ Navigate to products on success

Edit Product:
  ├─ isLoading = true
  ├─ Disable save button
  ├─ Make API call
  └─ Close modal, update grid

Delete Product:
  ├─ isLoading = true
  ├─ Remove from grid
  └─ No UI blocking (quick operation)
```

---

## Routing Structure

```
/
├─ index element: <AnalyticsScreen>
├─ /products element: <ProductsScreen>
├─ /products/add element: <AddProductScreen>
├─ /ecommerce element: <EcommerceInsightsScreen>
└─ /logistics element: <LogisticsScreen>

All routes wrapped in:
├─ DashboardProvider (context)
└─ Layout (sidebar + topbar)
```

---

## Benefits of This Architecture

✅ **Single Source of Truth** - All state in DashboardContext
✅ **Real-Time Sync** - Changes propagate instantly to all screens
✅ **No Prop Drilling** - Direct context access where needed
✅ **Performance** - useMemo prevents unnecessary recalculations
✅ **Error Handling** - Centralized API error management
✅ **Scalability** - Easy to add new screens or context values
✅ **Maintainability** - Clear separation of concerns
✅ **Type Safety** - Full TypeScript typing throughout

---

## Future Enhancement Points

If needed in future:
- Add Redux for more complex state management
- Implement API authentication layer
- Add WebSocket support for real-time data
- Add data persistence (localStorage/SessionStorage)
- Implement data caching strategies
- Add request debouncing for search

---

