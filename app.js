const { createClient } = supabase;
const DB_URL = 'https://sgnqsdqtlyjkmzcqzghq.supabase.co';
const DB_KEY = 'sb_publishable_bCVPUuyZyG85yZEmo3ImLQ_vlIeEyDN';
const _db = createClient(DB_URL, DB_KEY);

window.onload = () => {
    if(sessionStorage.getItem("isLoggedIn") === "true") {
        document.getElementById('login-overlay').style.display = 'none';
        document.getElementById('main-app').classList.remove('hidden');
        document.getElementById('user-display').innerText = sessionStorage.getItem("userName");
        renderDashboard(); 
    }
};

async function doLogin() {
    const u = document.getElementById('loginUser').value.trim();
    const p = document.getElementById('loginPass').value.trim();
    const msg = document.getElementById('loginMsg');
    const btn = document.getElementById('loginBtn');

    // --- BYPASS LOGIC (Sirf testing ke liye) ---
    // Agar internet nahi hai ya Supabase down hai, toh bhi ye kaam karega
    if(u === "admin" && p === "admin123") {
        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("userName", "Yavneesh Admin");
        location.reload();
        return;
    }

    btn.innerText = "Checking... ⏳";
    msg.classList.add('hidden');

    try {
        const { data, error } = await _db
            .from('users_master')
            .select('*')
            .eq('username', u)
            .eq('password', p);

        if (data && data.length > 0) {
            sessionStorage.setItem("isLoggedIn", "true");
            sessionStorage.setItem("userName", data[0].full_name);
            location.reload(); 
        } else {
            msg.innerText = "Invalid ID or Password! ❌";
            msg.classList.remove('hidden');
        }
    } catch (err) {
        console.log("Supabase error, but bypass is active.");
    } finally {
        btn.innerText = "Login";
    }
}

function doLogout() {
    sessionStorage.clear();
    location.reload();
}

function openVendorRegistrationForm() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Vendor Registration Hub";

    content.innerHTML = `
    <style>
        .glass-card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(226, 232, 240, 0.8);
        }
        .floating-group { position: relative; margin-bottom: 1.5rem; }
        .floating-input {
            width: 100%;
            padding: 1rem 0.8rem 0.5rem;
            background: #f8fafc;
            border: 2px solid #e2e8f0;
            border-radius: 1rem;
            outline: none;
            transition: all 0.3s ease;
            font-weight: 600;
            font-size: 0.9rem;
        }
        .floating-label {
            position: absolute;
            left: 0.8rem;
            top: 0.8rem;
            color: #94a3b8;
            font-size: 0.85rem;
            font-weight: 700;
            pointer-events: none;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .floating-input:focus ~ .floating-label,
        .floating-input:not(:placeholder-shown) ~ .floating-label {
            top: 0.2rem;
            font-size: 0.65rem;
            color: #4f46e5;
        }
        .floating-input:focus { border-color: #4f46e5; background: #fff; box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1); }
        .section-title { font-size: 0.7rem; font-weight: 900; color: #64748b; text-transform: uppercase; letter-spacing: 2px; border-left: 4px solid #4f46e5; padding-left: 10px; margin: 20px 0 15px; }
    </style>

    <div class="max-w-5xl mx-auto pb-20">
        <div class="glass-card p-10 rounded-[45px] shadow-2xl shadow-indigo-100/50">
            
            <div class="flex justify-between items-start mb-10">
                <div>
                    <h3 class="text-3xl font-black text-indigo-950 tracking-tighter uppercase">Vendor Enrollment</h3>
                    <div class="mt-2 flex items-center gap-2">
                        <span class="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">Cat-A</span>
                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Daily Collection Unit</span>
                    </div>
                </div>
                <button onclick="ui_openMasterHub()" class="bg-slate-100 hover:bg-red-50 hover:text-red-600 p-3 rounded-2xl transition-all group">
                    <span class="text-xs font-black uppercase tracking-widest">Cancel</span>
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-5">
                
                <div class="md:col-span-4 section-title">📍 System & Route Info</div>
                
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_id" class="floating-input" placeholder=" ">
                    <label class="floating-label">Vendor ID</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_dairy" class="floating-input" placeholder=" ">
                    <label class="floating-label">Dairy Name</label>
                </div>
                <div class="floating-group md:col-span-1">
    <input type="text" id="f_village" class="floating-input" placeholder=" ">
    <label class="floating-label">Village Name</label>
</div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_mcc" class="floating-input" placeholder=" ">
                    <label class="floating-label">MCC Name</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_route" class="floating-input" placeholder=" ">
                    <label class="floating-label">Route No & Name</label>
                </div>

                <div class="md:col-span-4 section-title">👤 Personal Details</div>
                
                <div class="floating-group md:col-span-2">
                    <input type="text" id="v_name" class="floating-input" placeholder=" ">
                    <label class="floating-label">Vendor Full Name</label>
                </div>
                <div class="floating-group md:col-span-2">
                    <input type="text" id="v_father" class="floating-input" placeholder=" ">
                    <label class="floating-label">Father's Name</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_pan" class="floating-input" placeholder=" ">
                    <label class="floating-label">PAN Card No.</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_aadhar" class="floating-input" placeholder=" ">
                    <label class="floating-label">Aadhar Number</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="number" step="0.01" id="v_comm" class="floating-input" placeholder=" ">
                    <label class="floating-label">VLC Comm. (₹/Ltr)</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_mob" class="floating-input" placeholder=" ">
                    <label class="floating-label">Mobile No.</label>
                </div>

                <div class="md:col-span-4 section-title">🏦 Bank Settlement Details</div>
                
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_bank" class="floating-input" placeholder=" ">
                    <label class="floating-label">Bank Name</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_ifsc" class="floating-input" placeholder=" ">
                    <label class="floating-label">IFSC Code</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_acc" class="floating-input" placeholder=" ">
                    <label class="floating-label">Account No.</label>
                </div>
                <div class="floating-group md:col-span-1">
                    <input type="text" id="v_branch" class="floating-input" placeholder=" ">
                    <label class="floating-label">Branch</label>
                </div>
            </div>

            <div class="mt-12 flex justify-end gap-4 border-t pt-10">
                <button onclick="saveVendorData()" class="px-16 py-5 bg-indigo-600 text-white font-black rounded-3xl hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition-all uppercase tracking-[2px] text-xs">
                    Authorize & Register
                </button>
            </div>
        </div>
    </div>
    `;
}
function ui_openMasterHub() {
    // 1. Dashboard hide karna
    const dashView = document.getElementById('view-dashboard');
    if (dashView) dashView.classList.add('hidden');

    const content = document.getElementById('content-area');
    if (!content) return;

    document.getElementById('page-title').innerText = "🚀 Krishna Master Hub";

    // 2. Content Area update (Dropdown + List + Rate Master)
    content.innerHTML = `
        <div class="max-w-6xl mx-auto animate-in fade-in duration-500">
            <div class="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100">
                <div class="flex items-center gap-4 mb-8">
                    <div class="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-2xl text-white">⚙️</div>
                    <div>
                        <h3 class="text-2xl font-black text-indigo-950 uppercase tracking-tighter">Master Control</h3>
                        <p class="text-xs text-slate-400 font-bold uppercase">Database & Pricing Management</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <div class="md:col-span-1 space-y-4 p-6 bg-slate-50 rounded-[30px] border border-slate-100">
                        <label class="text-[10px] font-black text-slate-500 uppercase tracking-[2px] ml-2">Vendor Registration</label>
                        <select onchange="handleVendorCategory(this.value)" class="w-full p-4 bg-white border-2 border-slate-200 rounded-2xl font-bold text-indigo-900 outline-none focus:border-indigo-600 transition-all shadow-sm">
                            <option value="">-- Choose Category --</option>
                            <option value="Cat-A">Category-A (Daily)</option>
                            <option value="Cat-B">Category-B (MCC)</option>
                            <option value="Cat-C">Category-C (Plant)</option> 
                        </select>
                    </div>

                    <div onclick="viewVendorList()" class="p-6 bg-indigo-50 border-2 border-indigo-100 rounded-[30px] flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-100 transition-all group text-center">
                         <div class="text-3xl mb-2 group-hover:scale-110 transition-transform">📋</div>
                         <span class="text-xs font-black text-indigo-900 uppercase tracking-widest">View Vendor List</span>
                         <p class="text-[9px] text-indigo-400 font-bold mt-1">Manage Records</p>
                    </div>

                    <div onclick="ui_openRateMasterList()" class="p-6 bg-amber-50 border-2 border-amber-100 rounded-[30px] flex flex-col items-center justify-center cursor-pointer hover:bg-amber-100 transition-all group text-center">
                         <div class="text-3xl mb-2 group-hover:scale-110 transition-transform">📊</div>
                         <span class="text-xs font-black text-amber-900 uppercase tracking-widest">Rate Master</span>
                         <p class="text-[9px] text-amber-500 font-bold mt-1">Pricing & Formula</p>
                    </div>

                </div>
            </div>
        </div>
    `;
}

async function saveVendorData() {
    const btn = document.querySelector('button[onclick="saveVendorData()"]');
    
    // Data Collect karna
    const vendorData = {
        f_id: document.getElementById('v_id').value.trim(),
        f_name: document.getElementById('v_name').value.trim(),
        category: "Cat-A", // Aapka fixed category
        dairy_name: document.getElementById('v_dairy').value,
        mcc_name: document.getElementById('v_mcc').value,
        route_no: document.getElementById('v_route').value,
        f_father: document.getElementById('v_father').value,
        pan_no: document.getElementById('v_pan').value,
        aadhar_no: document.getElementById('v_aadhar').value,
        vlc_commission: parseFloat(document.getElementById('v_comm').value) || 0,
        mobile: document.getElementById('v_mob').value,
        village: document.getElementById('f_village').value, // 👈 Village field
        bank_name: document.getElementById('v_bank').value,
        ifsc_code: document.getElementById('v_ifsc').value,
        acc_no: document.getElementById('v_acc').value,
        branch_name: document.getElementById('v_branch').value
    };

    if (!vendorData.f_id || !vendorData.f_name) {
        alert("Bhai, Vendor ID aur Name compulsory hai!");
        return;
    }

    try {
        btn.innerText = "Saving Data... ⏳";
        btn.disabled = true;

        const { error } = await _db
            .from('farmers')
            .insert([vendorData]);

        if (error) throw error;

        alert("✅ " + vendorData.f_name + " successfully save ho gaya!");

        // Form reset logic
        const form = document.getElementById('vendorForm');
        if(form) form.reset();
        
        document.getElementById('v_id').focus();

    } catch (err) {
        console.error(err);
        alert("❌ Error: " + err.message);
    } finally {
        btn.innerText = "Authorize & Save";
        btn.disabled = false;
    }
}
async function viewVendorList() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Vendor Intelligence Hub";

    // Loading Animation
    content.innerHTML = `
        <div class="flex items-center justify-center p-20">
            <div class="animate-bounce flex space-x-2">
                <div class="h-3 w-3 bg-indigo-600 rounded-full"></div>
                <div class="h-3 w-3 bg-indigo-400 rounded-full"></div>
                <div class="h-3 w-3 bg-indigo-200 rounded-full"></div>
            </div>
        </div>
    `;

    try {
        const { data, error } = await _db
            .from('farmers')
            .select('*')
            .order('id', { ascending: false });

        if (error) throw error;

        content.innerHTML = `
        <style>
            .modern-table { border-spacing: 0 12px; border-collapse: separate; width: 100%; }
            
            /* Header Styling - Fixing Visibility */
            .modern-table thead th {
                color: #1e293b !important; /* Dark Slate Color */
                font-size: 11px;
                font-weight: 900;
                text-transform: uppercase;
                letter-spacing: 1.5px;
                padding: 15px 25px;
                border: none;
            }

            .modern-table tbody tr { 
                background: white; 
                box-shadow: 0 4px 15px rgba(0,0,0,0.03); 
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            .modern-table tbody tr:hover { 
                transform: translateY(-3px) scale(1.01); 
                box-shadow: 0 12px 30px rgba(79, 70, 229, 0.1); 
                z-index: 10; 
            }

            .modern-table td { padding: 20px 25px; border: none; }
            .modern-table td:first-child { border-radius: 24px 0 0 24px; }
            .modern-table td:last-child { border-radius: 0 24px 24px 0; }
            
            .custom-badge { font-size: 9px; font-weight: 900; padding: 4px 10px; border-radius: 8px; text-transform: uppercase; letter-spacing: 1px; }
            .badge-indigo { background: #eef2ff; color: #4f46e5; border: 1px solid #e0e7ff; }
            
            /* Stats Section */
            .stat-pill { background: white; padding: 10px 20px; border-radius: 20px; border: 1px solid #e2e8f0; display: flex; align-items: center; gap: 10px; }
        </style>

        <div class="max-w-7xl mx-auto pb-20 px-4 animate-in fade-in slide-in-from-bottom-5 duration-700">
            
            <div class="flex flex-col lg:flex-row justify-between items-center mb-10 gap-6 bg-slate-50/50 p-8 rounded-[40px] border border-white shadow-sm">
                <div class="flex items-center gap-5">
                    <div class="w-16 h-16 bg-indigo-600 rounded-[22px] flex items-center justify-center text-2xl shadow-xl shadow-indigo-100">📂</div>
                    <div>
                        <h3 class="text-3xl font-black text-slate-900 tracking-tighter leading-none">Vendor Directory</h3>
                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px] mt-2 flex items-center gap-2">
                            <span class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            Live Node: ${data.length} Records Connected
                        </p>
                    </div>
                </div>

                <div class="flex items-center gap-4">
                    <div class="stat-pill">
                        <span class="text-lg">👥</span>
                        <div class="flex flex-col">
                            <span class="text-[9px] font-black text-slate-400 uppercase leading-none">Total</span>
                            <span class="text-sm font-black text-slate-800">${data.length}</span>
                        </div>
                    </div>
                    <button onclick="ui_openMasterHub()" class="px-6 py-3 bg-white border-2 border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-indigo-600 transition-all shadow-sm">
                        ⬅ Hub
                    </button>
                    <button onclick="openCategoryAForm()" class="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all">
                        + Add New
                    </button>
                </div>
            </div>

            <div class="overflow-x-auto overflow-y-visible">
                <table class="modern-table">
                    <thead>
                        <tr>
                            <th class="text-left">Identification</th>
                            <th class="text-left">Contractor Details</th>
                            <th class="text-left">Route / MCC</th>
                            <th class="text-left">Settlement</th>
                            <th class="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody class="text-sm">
                        ${data.map(v => `
                            <tr>
                                <td>
                                    <div class="flex items-center gap-4">
                                        <div class="w-11 h-11 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 text-[10px]">#${v.id}</div>
                                        <div>
                                            <span class="custom-badge badge-indigo">ID: ${v.f_id}</span>
                                            <p class="text-[9px] text-slate-400 font-bold mt-1 uppercase tracking-tighter">CAT: ${v.category}</p>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <p class="font-black text-slate-800 uppercase tracking-tight">${v.f_name}</p>
                                    <p class="text-[10px] text-slate-400 font-bold uppercase mt-0.5 tracking-wide">S/O: ${v.f_father || '---'}</p>
                                </td>
                                <td>
                                    <div class="flex items-center gap-2">
                                        <div class="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                                        <p class="font-bold text-slate-700 italic text-xs">${v.route_no || 'No Route'}</p>
                                    </div>
                                    <p class="text-[9px] text-slate-300 font-bold mt-1 uppercase tracking-widest">${v.mcc_name || 'Direct Collection'}</p>
                                </td>
                                <td>
                                    <div class="flex flex-col">
                                        <span class="text-[10px] font-black text-indigo-900 leading-none">${v.bank_name || 'No Bank'}</span>
                                        <span class="text-[9px] text-slate-400 font-bold mt-1 uppercase tracking-tighter">A/C: ${v.acc_no || '---'}</span>
                                    </div>
                                </td>
                                <td>
                                    <div class="flex justify-center gap-3">
                                        <button onclick="editVendor(${JSON.stringify(v).replace(/"/g, '&quot;')})" 
                                            class="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm border border-indigo-100 flex items-center justify-center">
                                            ✏️
                                        </button>
                                        <button onclick="deleteVendor(${v.id}, '${v.f_name}')" 
                                            class="w-10 h-10 bg-red-50 text-red-500 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm border border-red-100 flex items-center justify-center">
                                            🗑️
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                
                ${data.length === 0 ? `
                    <div class="bg-white p-24 text-center rounded-[50px] border-2 border-dashed border-slate-100">
                        <div class="text-5xl mb-4 grayscale opacity-30">📁</div>
                        <h4 class="font-black text-slate-300 uppercase tracking-widest text-sm italic">Archive is Empty</h4>
                    </div>
                ` : ''}
            </div>
        </div>
        `;
    } catch (err) {
        alert("Sync Fail: " + err.message);
    }
}

function editVendor(vendor) {
    // 1. Sahi Form Open karna Category ke hisaab se
    if (vendor.category === "Cat-B") {
        openCategoryBForm();
        document.getElementById('page-title').innerText = "Edit MCC Record";
    } 
    else if (vendor.category === "Cat-C") {
        openCategoryCForm();
        document.getElementById('page-title').innerText = "Edit Plant Record";
    } 
    else {
        openCategoryAForm();
        document.getElementById('page-title').innerText = "Edit Vendor Record";
    }
    
    // 2. COMMON FIELDS (Jo har category mein hote hain)
    // Thoda sa delay diya hai taaki HTML render ho jaye
    setTimeout(() => {
        if(document.getElementById('v_id')) document.getElementById('v_id').value = vendor.f_id;
        if(document.getElementById('v_name')) document.getElementById('v_name').value = vendor.f_name;
        if(document.getElementById('v_dairy')) document.getElementById('v_dairy').value = vendor.dairy_name || '';
        if(document.getElementById('v_mob')) document.getElementById('v_mob').value = vendor.mobile || '';
        if(document.getElementById('v_bank')) document.getElementById('v_bank').value = vendor.bank_name || '';
        if(document.getElementById('v_ifsc')) document.getElementById('v_ifsc').value = vendor.ifsc_code || '';
        if(document.getElementById('v_acc')) document.getElementById('v_acc').value = vendor.acc_no || '';

        // 3. CATEGORY SPECIFIC FIELDS
        if (vendor.category === "Cat-A") {
    // Basic Details
    if(document.getElementById('v_route')) document.getElementById('v_route').value = vendor.route_no || '';
    if(document.getElementById('v_father')) document.getElementById('v_father').value = vendor.f_father || '';
    if(document.getElementById('v_aadhar')) document.getElementById('v_aadhar').value = vendor.aadhar_no || '';
    if(document.getElementById('v_pan')) document.getElementById('v_pan').value = vendor.pan_no || '';
    
    // Naya: Village aur MCC Name fill karna
    if(document.getElementById('f_village')) document.getElementById('f_village').value = vendor.village || '';
    if(document.getElementById('v_mcc')) document.getElementById('v_mcc').value = vendor.mcc_name || '';
    
    // Commission aur Bank Details
    if(document.getElementById('v_comm')) document.getElementById('v_comm').value = vendor.vlc_commission || 0;
    if(document.getElementById('v_branch')) document.getElementById('v_branch').value = vendor.branch_name || '';
}

        if (vendor.category === "Cat-B") {
            if(document.getElementById('v_address')) document.getElementById('v_address').value = vendor.address || '';
            if(document.getElementById('v_chilling_owner')) document.getElementById('v_chilling_owner').value = vendor.chilling_owner_name || '';
            if(document.getElementById('v_chilling_cost')) document.getElementById('v_chilling_cost').value = vendor.chilling_cost || 0;
            if(document.getElementById('v_min_qty')) document.getElementById('v_min_qty').value = vendor.min_qty_limit || 0;
            if(document.getElementById('v_owner_pan')) document.getElementById('v_owner_pan').value = vendor.chilling_owner_pan || '';
        }

        if (vendor.category === "Cat-C") {
            if(document.getElementById('v_address')) document.getElementById('v_address').value = vendor.address || '';
            if(document.getElementById('v_gst')) document.getElementById('v_gst').value = vendor.gstin || '';
        }

        // 4. Update Button Logic
        let updateFn = "updateVendorData"; 
        if(vendor.category === "Cat-B") updateFn = "updateMccData";
        if(vendor.category === "Cat-C") updateFn = "updatePlantData";

        // Saare buttons scan karke save/register wala dhoondna
        const allBtns = document.getElementsByTagName('button');
        for (let btn of allBtns) {
            if (btn.innerText.toLowerCase().includes('save') || 
                btn.innerText.toLowerCase().includes('register') || 
                btn.innerText.toLowerCase().includes('authorize')) {
                
                btn.innerText = "Update & Save Changes";
                btn.setAttribute("onclick", `${updateFn}(${vendor.id})`);
                // Style thoda badal dete hain taaki pata chale Edit mode hai
                btn.style.background = "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"; 
                break;
            }
        }
        
        // Reset button ko Cancel Edit banana
        const resetBtn = document.querySelector('button[onclick^="document.getElementById"], button[onclick="resetForm()"]');
        if(resetBtn) {
            resetBtn.innerText = "Cancel Edit";
            resetBtn.setAttribute("onclick", "viewVendorList()");
        }
    }, 100); // 100ms ka delay safe hai
}
async function updateVendorData(dbId) {
    const btn = document.querySelector('button[onclick^="updateVendorData"]');
    
    const updatedData = {
        f_id: document.getElementById('v_id').value.trim(),
        f_name: document.getElementById('v_name').value.trim(),
        dairy_name: document.getElementById('v_dairy').value,
        mcc_name: document.getElementById('v_mcc').value, // 👈 Ye zaroori hai
        route_no: document.getElementById('v_route').value,
        f_father: document.getElementById('v_father').value,
        pan_no: document.getElementById('v_pan').value,
        aadhar_no: document.getElementById('v_aadhar').value,
        vlc_commission: parseFloat(document.getElementById('v_comm').value) || 0,
        mobile: document.getElementById('v_mob').value,
        village: document.getElementById('f_village').value, // 👈 Village check
        bank_name: document.getElementById('v_bank').value,
        ifsc_code: document.getElementById('v_ifsc').value,
        acc_no: document.getElementById('v_acc').value,
        branch_name: document.getElementById('v_branch').value
    };

    try {
        btn.innerText = "Updating... ⏳";
        const { error } = await _db.from('farmers').update(updatedData).eq('id', dbId);
        if (error) throw error;

        alert("✅ Vendor Details Updated!");
        viewVendorList(); // List par wapas jao

    } catch (err) {
        alert("❌ Update Fail: " + err.message);
    }
}

async function deleteVendor(id, name) {
    if (confirm(`⚠️ Kya aap pakka "${name}" ko delete karna chahte hain?`)) {
        try {
            const { error } = await _db
                .from('farmers')
                .delete()
                .eq('id', id);

            if (error) throw error;

            alert("Vendor delete ho gaya! ✅");
            viewVendorList(); // List refresh karein
        } catch (err) {
            alert("Delete nahi ho paya: " + err.message);
        }
    }
}


function openCategoryAForm() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Registration: Category-A";

    content.innerHTML = `
    <style>
        /* Modern Glassmorphism & UI Tweaks */
        .form-container {
            animation: slideUp 0.4s ease-out;
        }
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .floating-group { position: relative; margin-bottom: 1.5rem; }
        .floating-input {
            width: 100%;
            padding: 1.25rem 1rem 0.6rem;
            background: #f8fafc;
            border: 2px solid #e2e8f0;
            border-radius: 1.25rem;
            outline: none;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            font-weight: 600;
            font-size: 0.95rem;
            color: #1e1b4b;
        }
        .floating-label {
            position: absolute;
            left: 1rem;
            top: 1rem;
            color: #94a3b8;
            font-size: 0.8rem;
            font-weight: 800;
            pointer-events: none;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .floating-input:focus ~ .floating-label,
        .floating-input:not(:placeholder-shown) ~ .floating-label {
            top: 0.35rem;
            font-size: 0.65rem;
            color: #6366f1;
            font-weight: 900;
        }
        .floating-input:focus { 
            border-color: #6366f1; 
            background: #fff;
            box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.2);
        }
        .section-badge {
            font-size: 10px;
            font-weight: 900;
            color: #6366f1;
            background: #eef2ff;
            padding: 5px 15px;
            border-radius: 50px;
            display: inline-block;
            margin-bottom: 20px;
            border: 1px solid #e0e7ff;
        }
        .btn-reset {
            background: #fff;
            color: #64748b;
            border: 2px solid #e2e8f0;
            transition: all 0.3s ease;
        }
        .btn-reset:hover {
            background: #f1f5f9;
            color: #1e293b;
            border-color: #cbd5e1;
        }
    </style>

    <div class="max-w-5xl mx-auto pb-20 form-container">
        <div class="bg-white p-10 rounded-[50px] shadow-2xl shadow-slate-200/60 border border-slate-100 relative">
            
            <button onclick="ui_openMasterHub()" class="absolute right-8 top-8 w-12 h-12 flex items-center justify-center bg-slate-50 text-slate-400 rounded-full hover:bg-red-500 hover:text-white hover:rotate-90 transition-all duration-300">
                <span class="text-2xl font-bold">✕</span>
            </button>

            <div class="mb-10">
                <h3 class="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-tight">Vendor<br>Enrollment</h3>
                <p class="text-slate-400 font-bold text-xs uppercase tracking-[3px] mt-2">Daily Collection Master Entry</p>
            </div>

            <form id="vendorForm">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    
                    <div class="md:col-span-4"><span class="section-badge uppercase tracking-widest">📍 Center & Routing</span></div>
                    
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_id" class="floating-input" placeholder=" " required>
                        <label class="floating-label">Vendor ID</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_dairy" class="floating-input" placeholder=" ">
                        <label class="floating-label">Dairy Name</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_mcc" class="floating-input" placeholder=" ">
                        <label class="floating-label">MCC Name</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_route" class="floating-input" placeholder=" ">
                        <label class="floating-label">Route No/Name</label>
                    </div>

                    <div class="md:col-span-4 mt-4"><span class="section-badge uppercase tracking-widest">👤 Identity Details</span></div>
                    
                    <div class="floating-group md:col-span-2">
                        <input type="text" id="v_name" class="floating-input" placeholder=" " required>
                        <label class="floating-label">Farmer Full Name</label>
                    </div>
                    <div class="floating-group md:col-span-1">
    <input type="text" id="f_village" class="floating-input" placeholder=" ">
    <label class="floating-label">Village Name</label>
</div>
                    <div class="floating-group md:col-span-2">
                        <input type="text" id="v_father" class="floating-input" placeholder=" ">
                        <label class="floating-label">Father's Name</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_pan" class="floating-input" placeholder=" ">
                        <label class="floating-label">PAN Number</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_aadhar" class="floating-input" placeholder=" ">
                        <label class="floating-label">Aadhar No.</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="number" step="0.01" id="v_comm" class="floating-input" placeholder=" ">
                        <label class="floating-label">VLC Comm (₹)</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_mob" class="floating-input" placeholder=" ">
                        <label class="floating-label">Mobile No.</label>
                    </div>

                    <div class="md:col-span-4 mt-4"><span class="section-badge uppercase tracking-widest">🏦 Bank Settlement</span></div>
                    
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_bank" class="floating-input" placeholder=" ">
                        <label class="floating-label">Bank Name</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_ifsc" class="floating-input" placeholder=" ">
                        <label class="floating-label">IFSC Code</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_acc" class="floating-input" placeholder=" ">
                        <label class="floating-label">A/C Number</label>
                    </div>
                    <div class="floating-group md:col-span-1">
                        <input type="text" id="v_branch" class="floating-input" placeholder=" ">
                        <label class="floating-label">Branch</label>
                    </div>
                </div>

                <div class="mt-12 flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-100">
                    <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest">Secured Supabase DB Interface</p>
                    
                    <div class="flex gap-4 w-full md:w-auto">
                        <button type="button" onclick="resetForm()" class="btn-reset px-8 py-4 rounded-3xl font-black uppercase tracking-widest text-[10px] flex-1">
                            Reset Form
                        </button>
                        <button type="button" onclick="saveVendorData()" class="bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-4 rounded-3xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-indigo-200 transition-all flex-1">
                            Authorize & Save
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    `;
}

// 🧹 Reset Function
function resetForm() {
    if(confirm("Bhai, kya aap poora form clear karna chahte hain?")) {
        document.getElementById('vendorForm').reset();
    }
}

// Function to handle category selection
function handleVendorCategory(val) {
    if(val === "Cat-A") {
        openCategoryAForm();
    } else if (val !== "") {
        alert("Bhai, abhi sirf Category-A (Daily Collection) chalu hai!");
    }
}

function openCatASubPanel() {
    const content = document.getElementById('content-area');
    content.innerHTML = `
        <div class="flex flex-col gap-6">
            <button onclick="ui_openMasterHub()" class="w-fit text-[10px] font-black bg-white border border-slate-200 px-6 py-2 rounded-full hover:bg-slate-50 transition-all uppercase tracking-widest">⬅ Back to Categories</button>
            
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div onclick="openVendorRegistrationForm()" class="bg-white p-8 rounded-[35px] border border-indigo-100 shadow-xl hover:scale-105 transition-all cursor-pointer text-center border-b-8 border-b-indigo-600">
                    <div class="text-4xl mb-4">📝</div>
                    <h4 class="font-black text-indigo-950 uppercase text-sm tracking-tighter">Vendor Registration</h4>
                    <p class="text-[9px] text-slate-400 font-bold mt-1 uppercase">Daily Collection Master</p>
                </div>
            </div>
        </div>
    `;
}

function openCategoryBForm() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "MCC Registration (Cat-B)";

    content.innerHTML = `
    <style>
        .mcc-container {
            background: linear-gradient(135deg, #f1f5f9 0%, #fff 100%);
            min-height: 80vh;
            padding: 40px 20px;
        }
        .mcc-glass-form {
            background: rgba(255, 255, 255, 0.98);
            border-radius: 50px;
            box-shadow: 0 40px 100px rgba(15, 23, 42, 0.1);
            padding: 50px;
            max-width: 1000px;
            margin: 0 auto;
            position: relative;
            border: 1px solid #e2e8f0;
        }
        .mcc-luxury-group { position: relative; margin-bottom: 25px; }
        .mcc-input {
            width: 100%;
            padding: 1.5rem 1.2rem 0.7rem;
            background: #ffffff;
            border: 2px solid #e2e8f0;
            border-radius: 24px;
            outline: none;
            transition: all 0.3s ease;
            font-weight: 700;
            font-size: 1rem;
            color: #0f172a;
        }
        .mcc-label {
            position: absolute;
            left: 1.2rem;
            top: 1.2rem;
            color: #94a3b8;
            font-size: 0.8rem;
            font-weight: 800;
            pointer-events: none;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .mcc-input:focus ~ .mcc-label,
        .mcc-input:not(:placeholder-shown) ~ .mcc-label {
            top: 0.4rem;
            font-size: 0.6rem;
            color: #0ea5e9;
        }
        .mcc-input:focus {
            border-color: #0ea5e9;
            box-shadow: 0 10px 25px rgba(14, 165, 233, 0.1);
        }
        .mcc-section-title {
            font-size: 10px;
            font-weight: 900;
            color: #0ea5e9;
            background: #f0f9ff;
            padding: 5px 15px;
            border-radius: 50px;
            display: inline-block;
            margin: 20px 0;
            text-transform: uppercase;
            letter-spacing: 2px;
        }
    </style>

    <div class="mcc-container">
        <div class="mcc-glass-form animate-in fade-in slide-in-from-bottom-10 duration-700">
            
            <button onclick="ui_openMasterHub()" class="absolute right-10 top-10 w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                <span class="text-xl">✕</span>
            </button>

            <div class="flex flex-col items-center mb-12 text-center">
                <div class="w-16 h-16 bg-sky-500 rounded-3xl flex items-center justify-center text-3xl mb-4 shadow-lg">🏢</div>
                <h3 class="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">MCC Registration<br><span class="text-sky-500 text-2xl">Category - B</span></h3>
            </div>

            <form id="mccForm">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    
                    <div class="md:col-span-4"><span class="mcc-section-title">📍 MCC & Center Base</span></div>

                    <div class="mcc-luxury-group md:col-span-1">
                        <input type="text" id="v_id" class="mcc-input" placeholder=" " required>
                        <label class="mcc-label">MCC ID</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-1">
                        <input type="text" id="v_dairy" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">Dairy Name</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-2">
                        <input type="text" id="v_name" class="mcc-input" placeholder=" " required>
                        <label class="mcc-label">MCC Name</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-4">
                        <input type="text" id="v_address" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">Full Address</label>
                    </div>

                    <div class="md:col-span-4"><span class="mcc-section-title">❄️ Chilling & Operation Details</span></div>

                    <div class="mcc-luxury-group md:col-span-2">
                        <input type="text" id="v_chilling_owner" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">Chilling Owner Name</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-1">
                        <input type="number" step="0.01" id="v_chilling_cost" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">Chilling Cost (₹/Ltr)</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-1">
                        <input type="number" id="v_min_qty" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">Min Qty (if any)</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-2">
                        <input type="text" id="v_owner_pan" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">Owner PAN Card</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-2">
                        <input type="text" id="v_mob" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">Contact Number</label>
                    </div>

                    <div class="md:col-span-4"><span class="mcc-section-title">🏦 Payment Settlement (Owner)</span></div>

                    <div class="mcc-luxury-group md:col-span-1">
                        <input type="text" id="v_bank" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">Bank Name</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-1">
                        <input type="text" id="v_ifsc" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">IFSC Code</label>
                    </div>
                    <div class="mcc-luxury-group md:col-span-2">
                        <input type="text" id="v_acc" class="mcc-input" placeholder=" ">
                        <label class="mcc-label">A/C Number</label>
                    </div>
                </div>

                <div class="mt-12 flex justify-between items-center border-t pt-10">
                    <p class="text-[9px] font-black text-slate-300 uppercase tracking-[4px]">Krishna Logistics System</p>
                    <div class="flex gap-4">
                        <button type="button" onclick="document.getElementById('mccForm').reset()" class="px-8 py-4 bg-slate-100 text-slate-500 font-black rounded-2xl uppercase text-[10px] tracking-widest hover:bg-slate-200">Reset</button>
                        <button type="button" onclick="saveMccData()" class="px-12 py-4 bg-sky-500 text-white font-black rounded-2xl uppercase text-[10px] tracking-widest shadow-xl shadow-sky-100 hover:bg-sky-600 transition-all">Register MCC</button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    `;
}
function handleVendorCategory(val) {
    if(val === "Cat-A") {
        openCategoryAForm();
    } else if(val === "Cat-B") {
        openCategoryBForm();
    } else if (val !== "") {
        alert("Ye module abhi development mein hai!");
    }
}
async function saveMccData() {
    const btn = document.querySelector('button[onclick="saveMccData()"]');
    
    const mccData = {
        f_id: document.getElementById('v_id').value.trim(),
        f_name: document.getElementById('v_name').value.trim(),
        category: "Cat-B",
        dairy_name: document.getElementById('v_dairy').value,
        address: document.getElementById('v_address').value,
        chilling_owner_name: document.getElementById('v_chilling_owner').value,
        chilling_cost: parseFloat(document.getElementById('v_chilling_cost').value) || 0,
        min_qty_limit: parseFloat(document.getElementById('v_min_qty').value) || 0,
        chilling_owner_pan: document.getElementById('v_owner_pan').value,
        mobile: document.getElementById('v_mob').value,
        bank_name: document.getElementById('v_bank').value,
        ifsc_code: document.getElementById('v_ifsc').value,
        acc_no: document.getElementById('v_acc').value
    };

    if (!mccData.f_id || !mccData.f_name) {
        alert("Bhai, MCC ID aur Name zaroori hai!");
        return;
    }

    try {
        btn.innerText = "Registering... ⏳";
        btn.disabled = true;

        const { error } = await _db.from('farmers').insert([mccData]);
        if (error) throw error;

        alert("✅ MCC " + mccData.f_name + " register ho gaya!");
        document.getElementById('mccForm').reset();
    } catch (err) {
        alert("❌ Error: " + err.message);
    } finally {
        btn.innerText = "Register MCC";
        btn.disabled = false;
    }
}
function openCategoryCForm() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Plant Dispatch Registration (Cat-C)";

    content.innerHTML = `
    <style>
        .plant-container {
            background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
            min-height: 80vh;
            padding: 40px 20px;
        }
        .plant-glass-form {
            background: rgba(255, 255, 255, 0.98);
            border-radius: 50px;
            box-shadow: 0 40px 100px rgba(6, 78, 59, 0.08);
            padding: 50px;
            max-width: 1000px;
            margin: 0 auto;
            position: relative;
            border: 1px solid #dcfce7;
        }
        .plant-luxury-group { position: relative; margin-bottom: 25px; }
        .plant-input {
            width: 100%;
            padding: 1.5rem 1.2rem 0.7rem;
            background: #ffffff;
            border: 2px solid #e2e8f0;
            border-radius: 24px;
            outline: none;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            font-weight: 700;
            font-size: 1rem;
            color: #064e3b;
        }
        .plant-label {
            position: absolute;
            left: 1.2rem;
            top: 1.2rem;
            color: #94a3b8;
            font-size: 0.8rem;
            font-weight: 800;
            pointer-events: none;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        .plant-input:focus ~ .plant-label,
        .plant-input:not(:placeholder-shown) ~ .plant-label {
            top: 0.4rem;
            font-size: 0.6rem;
            color: #059669;
        }
        .plant-input:focus {
            border-color: #059669;
            box-shadow: 0 10px 25px rgba(5, 150, 105, 0.1);
        }
        .plant-section-title {
            font-size: 10px;
            font-weight: 900;
            color: #059669;
            background: #ecfdf5;
            padding: 6px 18px;
            border-radius: 50px;
            display: inline-block;
            margin: 20px 0;
            text-transform: uppercase;
            letter-spacing: 2px;
            border: 1px solid #d1fae5;
        }
        .btn-plant-save {
            background: linear-gradient(135deg, #059669 0%, #064e3b 100%);
            color: white;
            padding: 18px 40px;
            border-radius: 22px;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 2px;
            font-size: 11px;
            box-shadow: 0 15px 30px rgba(5, 150, 105, 0.2);
            border: none;
            transition: 0.3s;
        }
        .btn-plant-save:hover { transform: translateY(-3px); shadow: 0 20px 40px rgba(5, 150, 105, 0.3); }
    </style>

    <div class="plant-container">
        <div class="plant-glass-form animate-in fade-in slide-in-from-bottom-10 duration-700">
            
            <button onclick="ui_openMasterHub()" class="absolute right-10 top-10 w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
                <span class="text-xl">✕</span>
            </button>

            <div class="flex flex-col items-center mb-12 text-center">
                <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center text-3xl mb-4 shadow-inner">🏭</div>
                <h3 class="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">Plant Dispatch<br><span class="text-emerald-600 text-2xl tracking-widest">Category - C</span></h3>
            </div>

            <form id="plantForm">
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    
                    <div class="md:col-span-4"><span class="plant-section-title">🏭 Basic Plant Identity</span></div>

                    <div class="plant-luxury-group md:col-span-1">
                        <input type="text" id="v_id" class="plant-input" placeholder=" " required>
                        <label class="plant-label">Plant ID</label>
                    </div>
                    <div class="plant-luxury-group md:col-span-3">
                        <input type="text" id="v_name" class="plant-input" placeholder=" " required>
                        <label class="plant-label">Plant Name</label>
                    </div>
                    <div class="plant-luxury-group md:col-span-2">
                        <input type="text" id="v_address" class="plant-input" placeholder=" ">
                        <label class="plant-label">Plant Address</label>
                    </div>
                    <div class="plant-luxury-group md:col-span-1">
                        <input type="text" id="v_mob" class="plant-input" placeholder=" ">
                        <label class="plant-label">Contact No</label>
                    </div>
                    <div class="plant-luxury-group md:col-span-1">
                        <input type="text" id="v_gst" class="plant-input" placeholder=" ">
                        <label class="plant-label">GSTIN Number</label>
                    </div>

                    <div class="md:col-span-4"><span class="plant-section-title">🏦 Billing & Bank Details</span></div>

                    <div class="plant-luxury-group md:col-span-1">
                        <input type="text" id="v_bank" class="plant-input" placeholder=" ">
                        <label class="plant-label">Bank Name</label>
                    </div>
                    <div class="plant-luxury-group md:col-span-1">
                        <input type="text" id="v_ifsc" class="plant-input" placeholder=" ">
                        <label class="plant-label">IFSC Code</label>
                    </div>
                    <div class="plant-luxury-group md:col-span-2">
                        <input type="text" id="v_acc" class="plant-input" placeholder=" ">
                        <label class="plant-label">Account Number</label>
                    </div>
                </div>

                <div class="mt-12 flex justify-between items-center border-t border-slate-50 pt-10">
                    <p class="text-[9px] font-black text-slate-300 uppercase tracking-[4px]">Krishna Dispatch Node</p>
                    <div class="flex gap-4">
                        <button type="button" onclick="document.getElementById('plantForm').reset()" class="px-8 py-4 bg-slate-50 text-slate-400 font-black rounded-2xl uppercase text-[10px] tracking-widest hover:bg-slate-100">Reset</button>
                        <button type="button" onclick="savePlantData()" class="btn-plant-save">Register Plant</button>
                    </div>
                </div>
            </form>
        </div>
    </div>
    `;
}
function handleVendorCategory(val) {
    if(val === "Cat-A") {
        openCategoryAForm();
    } else if(val === "Cat-B") {
        openCategoryBForm();
    } else if(val === "Cat-C") {
        openCategoryCForm();
    }
}
async function savePlantData() {
    const btn = document.querySelector('button[onclick="savePlantData()"]');
    
    const plantData = {
        f_id: document.getElementById('v_id').value.trim(),
        f_name: document.getElementById('v_name').value.trim(),
        category: "Cat-C",
        address: document.getElementById('v_address').value,
        mobile: document.getElementById('v_mob').value,
        gstin: document.getElementById('v_gst').value,
        bank_name: document.getElementById('v_bank').value,
        ifsc_code: document.getElementById('v_ifsc').value,
        acc_no: document.getElementById('v_acc').value
    };

    if (!plantData.f_id || !plantData.f_name) {
        alert("Bhai, Plant ID aur Name bharna zaroori hai!");
        return;
    }

    try {
        btn.innerText = "Registering... ⏳";
        btn.disabled = true;

        const { error } = await _db.from('farmers').insert([plantData]);
        if (error) throw error;

        alert("✅ Plant " + plantData.f_name + " register ho gaya!");
        document.getElementById('plantForm').reset();
    } catch (err) {
        alert("❌ Error: " + err.message);
    } finally {
        btn.innerText = "Register Plant";
        btn.disabled = false;
    }
}
async function updateMccData(dbId) {
    const btn = document.querySelector('button[onclick^="updateMccData"]');
    
    const mccData = {
        f_id: document.getElementById('v_id').value.trim(),
        f_name: document.getElementById('v_name').value.trim(),
        category: "Cat-B", // Category fix rakhi hai
        dairy_name: document.getElementById('v_dairy').value,
        address: document.getElementById('v_address').value,
        chilling_owner_name: document.getElementById('v_chilling_owner').value,
        chilling_cost: parseFloat(document.getElementById('v_chilling_cost').value) || 0,
        min_qty_limit: parseFloat(document.getElementById('v_min_qty').value) || 0,
        chilling_owner_pan: document.getElementById('v_owner_pan').value,
        mobile: document.getElementById('v_mob').value,
        bank_name: document.getElementById('v_bank').value,
        ifsc_code: document.getElementById('v_ifsc').value,
        acc_no: document.getElementById('v_acc').value
    };

    try {
        btn.innerText = "Updating MCC... ⏳";
        btn.disabled = true;

        const { error } = await _db
            .from('farmers')
            .update(mccData)
            .eq('id', dbId);

        if (error) throw error;

        alert("✅ MCC: " + mccData.f_name + " ka data update ho gaya!");
        viewVendorList(); // Wapas list par le jao

    } catch (err) {
        alert("❌ Update Fail: " + err.message);
    } finally {
        btn.disabled = false;
        btn.innerText = "Update & Save Changes";
    }
}
async function updatePlantData(dbId) {
    const btn = document.querySelector('button[onclick^="updatePlantData"]');
    
    const plantData = {
        f_id: document.getElementById('v_id').value.trim(),
        f_name: document.getElementById('v_name').value.trim(),
        category: "Cat-C",
        address: document.getElementById('v_address').value,
        mobile: document.getElementById('v_mob').value,
        gstin: document.getElementById('v_gst').value,
        bank_name: document.getElementById('v_bank').value,
        ifsc_code: document.getElementById('v_ifsc').value,
        acc_no: document.getElementById('v_acc').value
    };

    try {
        btn.innerText = "Updating Plant... ⏳";
        btn.disabled = true;

        const { error } = await _db
            .from('farmers')
            .update(plantData)
            .eq('id', dbId);

        if (error) throw error;

        alert("✅ Plant: " + plantData.f_name + " ka data update ho gaya!");
        viewVendorList();

    } catch (err) {
        alert("❌ Update Fail: " + err.message);
    } finally {
        btn.disabled = false;
        btn.innerText = "Update & Save Changes";
    }
}

function ui_openOperationPanel() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Live Operations Control";

    content.innerHTML = `
    <div class="max-w-6xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-5 duration-700">
        
        <div class="mb-10 text-center md:text-left">
            <h3 class="text-4xl font-black text-slate-900 tracking-tighter uppercase">Operations <span class="text-indigo-600">Hub</span></h3>
            <p class="text-xs text-slate-400 font-black uppercase tracking-[4px] mt-2 italic">Daily Transaction Management System</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div onclick="ui_openDailyCollection()" class="group bg-white p-8 rounded-[45px] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden">
                <div class="absolute -right-4 -top-4 w-24 h-24 bg-indigo-50 rounded-full opacity-50 group-hover:scale-150 transition-all"></div>
                <div class="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-3xl mb-6 shadow-lg shadow-indigo-200">🥛</div>
                <h4 class="text-xl font-black text-slate-800 uppercase tracking-tighter">Daily<br>Collection</h4>
                <p class="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest leading-relaxed">Village Level Milk Entry<br>(Morning / Evening)</p>
                <div class="mt-6 flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest">
                    Open Entry <span>→</span>
                </div>
            </div>

            <div onclick="ui_openMccCollection()" class="group bg-white p-8 rounded-[45px] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-sky-100 hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden">
                <div class="absolute -right-4 -top-4 w-24 h-24 bg-sky-50 rounded-full opacity-50 group-hover:scale-150 transition-all"></div>
                <div class="w-16 h-16 bg-sky-500 rounded-3xl flex items-center justify-center text-3xl mb-6 shadow-lg shadow-sky-200">🏢</div>
                <h4 class="text-xl font-black text-slate-800 uppercase tracking-tighter">MCC<br>Collection</h4>
                <p class="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest leading-relaxed">Chilling Center Entries<br>& Bulk Purchase</p>
                <div class="mt-6 flex items-center gap-2 text-sky-500 font-black text-[10px] uppercase tracking-widest">
                    Open Center <span>→</span>
                </div>
            </div>

            <div onclick="ui_openMccDispatch()" class="group bg-white p-8 rounded-[45px] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-100 hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden">
                <div class="absolute -right-4 -top-4 w-24 h-24 bg-emerald-50 rounded-full opacity-50 group-hover:scale-150 transition-all"></div>
                <div class="w-16 h-16 bg-emerald-500 rounded-3xl flex items-center justify-center text-3xl mb-6 shadow-lg shadow-emerald-200">🚚</div>
                <h4 class="text-xl font-black text-slate-800 uppercase tracking-tighter">Plant<br>Dispatch</h4>
                <p class="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest leading-relaxed">Milk Outward to Plants<br>& Tanker Dispatch</p>
                <div class="mt-6 flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest">
                    Start Dispatch <span>→</span>
                </div>
            </div>

        </div>

        <div class="mt-16 p-8 bg-slate-900 rounded-[40px] flex flex-col md:flex-row justify-between items-center gap-6">
            <div class="flex items-center gap-4">
                <div class="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[3px]">System Ready for Transactions</p>
            </div>
            <div class="text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                Krishna Logistics & Dairy Management v3.0
            </div>
        </div>
    </div>
    `;
}




function ui_openDailyCollection() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Daily Milk Collection";

    content.innerHTML = `
    <style>
        .op-container { background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); min-height: 90vh; padding: 30px; }
        .entry-card { 
            background: white; border-radius: 40px; padding: 40px; 
            box-shadow: 0 20px 50px rgba(0,0,0,0.05); border: 1px solid #fff;
        }
        .input-box {
            width: 100%; padding: 15px 20px; border-radius: 18px; border: 2px solid #f1f5f9;
            font-weight: 800; color: #1e293b; outline: none; transition: 0.3s; background: #f8fafc;
        }
        .input-box:focus { border-color: #6366f1; background: #fff; box-shadow: 0 10px 20px rgba(99, 102, 241, 0.1); }
        .label-text { font-size: 10px; font-weight: 900; color: #64748b; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 8px; display: block; margin-left: 5px; }
        .read-only { background: #f1f5f9 !important; color: #94a3b8; cursor: not-allowed; }
        .calc-highlight { color: #6366f1; font-size: 1.2rem; }
    </style>

    <div class="op-container">
        <div class="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700">
            
            <div class="flex justify-between items-center mb-8">
                <div>
                    <h3 class="text-3xl font-black text-slate-900 tracking-tighter uppercase">Daily Collection</h3>
                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px]">Manual & Bulk Smart Entry</p>
                </div>
                <div class="flex gap-3">
                    <button onclick="ui_openOperationPanel()" class="px-6 py-3 bg-white text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-200 shadow-sm">⬅ Back</button>
                    <button onclick="triggerExcelImport()" class="px-6 py-3 bg-emerald-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all">📥 Import Excel</button>
                    <button onclick="ui_openDailyCollectionList()" class="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg">📋 View Records</button>
                </div>
            </div>

            <div class="entry-card">
                <form id="milkEntryForm">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                        
                        <div>
                            <label class="label-text">Date</label>
                            <input type="date" id="m_date" class="input-box" value="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div>
                            <label class="label-text">Shift</label>
                            <select id="m_shift" class="input-box">
                                <option value="Morning">Morning</option>
                                <option value="Evening">Evening</option>
                            </select>
                        </div>
                        <div>
                            <label class="label-text">Sample No</label>
                            <input type="number" id="m_sample" class="input-box read-only" readonly value="1">
                        </div>
                        <div>
                            <label class="label-text">Cattle Type</label>
                            <input type="text" id="m_cattle" class="input-box read-only" readonly placeholder="Auto">
                        </div>

                        <div class="md:col-span-1">
                            <label class="label-text">Vendor ID</label>
                            <input type="text" id="m_v_id" class="input-box" placeholder="Ex: 101" oninput="fetchVendorForEntry(this.value)">
                        </div>
                        <div class="md:col-span-3">
                            <label class="label-text">Vendor Name</label>
                            <input type="text" id="m_v_name" class="input-box read-only" readonly placeholder="Waiting for ID...">
                        </div>

                        <div class="bg-indigo-50/50 p-6 rounded-[30px] md:col-span-4 grid grid-cols-1 md:grid-cols-5 gap-4 border border-indigo-100">
                            <div>
                                <label class="label-text text-indigo-600">Qty (Ltr)</label>
                                <input type="number" step="0.1" id="m_qty" class="input-box border-indigo-100" placeholder="0.0" oninput="calculateMilkMetrics()">
                            </div>
                            <div>
                                <label class="label-text text-indigo-600">Fat %</label>
                                <input type="number" step="0.1" id="m_fat" class="input-box border-indigo-100" placeholder="0.0" oninput="calculateMilkMetrics()">
                            </div>
                            <div>
                                <label class="label-text text-indigo-600">SNF %</label>
                                <input type="number" step="0.1" id="m_snf" class="input-box border-indigo-100" placeholder="0.0" oninput="calculateMilkMetrics()">
                            </div>
                            <div>
                                <label class="label-text text-slate-400">Fat KG</label>
                                <input type="text" id="m_fat_kg" class="input-box read-only font-black calc-highlight" readonly value="0.000">
                            </div>
                            <div>
                                <label class="label-text text-slate-400">SNF KG</label>
                                <input type="text" id="m_snf_kg" class="input-box read-only font-black calc-highlight" readonly value="0.000">
                            </div>
                        </div>

                    </div>

<div class="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-slate-100 pt-10">
    <div class="hidden md:block">
        <p class="text-[9px] font-black text-slate-300 uppercase tracking-[4px] italic">Verified Supabase Realtime</p>
    </div>

    <div class="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
        <button type="button" onclick="manualResetEntryForm()" 
            class="px-8 py-4 bg-rose-50 text-rose-500 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-rose-100 hover:bg-rose-500 hover:text-white transition-all shadow-sm flex-1 sm:flex-none">
            Reset Form
        </button>
        
        <button type="button" onclick="saveDailyMilkEntry()" 
            class="px-16 py-4 bg-indigo-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-[2px] shadow-2xl shadow-indigo-200 hover:scale-105 active:scale-95 transition-all flex-1 sm:flex-none">
            Save Entry (F10)
        </button>
    </div>
</div>
            </div>
        </div>
    </div>
    `;
}
function manualResetEntryForm() {
    if(confirm("Kya aap poora form saaf (reset) karna chahte hain?")) {
        // Sirf data entry wale fields reset honge
        document.getElementById('m_v_id').value = "";
        document.getElementById('m_v_name').value = "Waiting for ID...";
        document.getElementById('m_qty').value = "";
        document.getElementById('m_fat').value = "";
        document.getElementById('m_snf').value = "";
        document.getElementById('m_fat_kg').value = "0.000";
        document.getElementById('m_snf_kg').value = "0.000";
        document.getElementById('m_cattle').value = "";
        
        // Focus wapas Vendor ID par le jayein
        document.getElementById('m_v_id').focus();
        console.log("Form Reset Done");
    }
}
// 1. Real-time Calculation & Auto Cattle Type
function calculateMilkMetrics() {
    const qty = parseFloat(document.getElementById('m_qty').value) || 0;
    const fat = parseFloat(document.getElementById('m_fat').value) || 0;
    const snf = parseFloat(document.getElementById('m_snf').value) || 0;

    // Fat KG = Qty * Fat / 100
    const fatKg = (qty * fat) / 100;
    document.getElementById('m_fat_kg').value = fatKg.toFixed(3);

    // SNF KG = Qty * Snf / 100
    const snfKg = (qty * snf) / 100;
    document.getElementById('m_snf_kg').value = snfKg.toFixed(3);

    // Cattle Type Logic: Fat >= 6.5 then B (Buffalo), else C (Cow)
    const cattleField = document.getElementById('m_cattle');
    if (fat > 0) {
        cattleField.value = fat >= 6.6 ? "B" : "C";
    } else {
        cattleField.value = "";
    }
}

// 2. Fetch Vendor Name from Cat-A based on ID
async function fetchVendorForEntry(vId) {
    if (vId.length < 1) return;
    
    try {
        const { data, error } = await _db
            .from('farmers')
            .select('f_name')
            .eq('f_id', vId)
            .eq('category', 'Cat-A')
            .single();

        if (data) {
            document.getElementById('m_v_name').value = data.f_name;
        } else {
            document.getElementById('m_v_name').value = "Not Found!";
        }
    } catch (e) {
        console.log("Search error");
    }
}

async function saveDailyMilkEntry() {
    const btn = document.querySelector('button[onclick="saveDailyMilkEntry()"]');
    
    // Data Object taiyaar karna
    const milkData = {
        entry_date: document.getElementById('m_date').value,
        shift: document.getElementById('m_shift').value,
        cattle_type: document.getElementById('m_cattle').value,
        sample_no: parseInt(document.getElementById('m_sample').value),
        vendor_id: document.getElementById('m_v_id').value.trim(),
        vendor_name: document.getElementById('m_v_name').value,
        qty: parseFloat(document.getElementById('m_qty').value) || 0,
        fat: parseFloat(document.getElementById('m_fat').value) || 0,
        snf: parseFloat(document.getElementById('m_snf').value) || 0,
        fat_kg: parseFloat(document.getElementById('m_fat_kg').value) || 0,
        snf_kg: parseFloat(document.getElementById('m_snf_kg').value) || 0
    };

    // Validation
    if (!milkData.vendor_id || milkData.qty <= 0) {
        alert("Bhai, Vendor ID aur Qty likhna zaroori hai!");
        return;
    }

    try {
        btn.innerText = "Saving... ⏳";
        btn.disabled = true;

        const { error } = await _db
            .from('milk_collection')
            .insert([milkData]);

        if (error) throw error;

        // ✅ Success logic
        console.log("Saved Successfully");
        
        // Sample Number badhana aur form reset karna
        const nextSample = milkData.sample_no + 1;
        
        // Reset specific fields
        document.getElementById('m_v_id').value = "";
        document.getElementById('m_v_name').value = "Waiting for ID...";
        document.getElementById('m_qty').value = "";
        document.getElementById('m_fat').value = "";
        document.getElementById('m_snf').value = "";
        document.getElementById('m_fat_kg').value = "0.000";
        document.getElementById('m_snf_kg').value = "0.000";
        document.getElementById('m_cattle').value = "";
        
        // Update next sample number
        document.getElementById('m_sample').value = nextSample;
        
        // Focus wapas Vendor ID par
        document.getElementById('m_v_id').focus();

    } catch (err) {
        alert("❌ Error: " + err.message);
    } finally {
        btn.innerText = "Save Entry (F10)";
        btn.disabled = false;
    }
}
// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Agar F10 dabaya jaye toh save function call ho
    if (e.key === "F10") {
        e.preventDefault();
        saveDailyMilkEntry();
    }
});

// 1. File Picker trigger karna
function triggerExcelImport() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.xlsx, .xls, .csv';
    
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            importMilkExcel(file);
        }
    };
    
    fileInput.click();
}

// 1. Excel Serial Date ko JS Date mein badalne ka function (Ise function ke bahar ya andar kahi bhi rakh dein)
function excelDateToJSDate(serial) {
    if(!serial || isNaN(serial)) return serial; // Agar pehle se string hai toh wahi rehne do
    const utc_days  = Math.floor(serial - 25569);
    const utc_value = utc_days * 86400;
    const date_info = new Date(utc_value * 1000);
    
    // YYYY-MM-DD format mein return karein
    return date_info.toISOString().split('T')[0];
}

// 2. Modified Import Logic
async function importMilkExcel(file) {
    if (typeof XLSX === 'undefined') { alert("Library not loaded!"); return; }

    const reader = new FileReader();
    reader.onload = async (e) => {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheetName = workbook.SheetNames[0];
            const jsonData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

            // 1. Database se Last Sample No dhoondna
            const { data: lastEntry } = await _db
                .from('milk_collection')
                .select('sample_no')
                .order('sample_no', { ascending: false })
                .limit(1);
            
            let startSample = lastEntry && lastEntry.length > 0 ? lastEntry[0].sample_no : 0;

            // 2. Cat-A se saare Vendors ka naam pehle hi load kar lena (Mapping ke liye)
            const { data: vendorList } = await _db.from('farmers').select('f_id, f_name').eq('category', 'Cat-A');
            const vendorMap = {};
            vendorList.forEach(v => vendorMap[String(v.f_id)] = v.f_name);

            const formattedData = jsonData.map((row, index) => {
                const getVal = (names) => {
                    const key = Object.keys(row).find(k => names.includes(k.trim().toLowerCase()));
                    return key ? row[key] : null;
                };

                let rawDate = getVal(['date', 'entry date']);
                let finalDate = (typeof rawDate === 'number') ? excelDateToJSDate(rawDate) : rawDate;
                
                const vId = String(getVal(['vendor id', 'v_id']));
                const qty = parseFloat(getVal(['qty', 'quantity'])) || 0;
                const fat = parseFloat(getVal(['fat', 'fat%'])) || 0;
                const snf = parseFloat(getVal(['snf', 'snf%'])) || 0;

                return {
                    entry_date: finalDate,
                    shift: getVal(['shift']) || 'Morning',
                    vendor_id: vId,
                    vendor_name: vendorMap[vId] || "Unknown Vendor", // Auto Mapping yahan ho rahi hai
                    qty: qty,
                    fat: fat,
                    snf: snf,
                    fat_kg: (qty * fat) / 100,
                    snf_kg: (qty * snf) / 100,
                    cattle_type: fat >= 6.5 ? "B" : "C",
                    sample_no: startSample + index + 1 // Last sample ke aage se counting
                };
            });

            const { error } = await _db.from('milk_collection').insert(formattedData);
            if (error) throw error;

            alert(`✅ ${formattedData.length} entries with Vendor Names imported successfully!`);
            ui_openDailyCollection(); 

        } catch (err) {
            alert("❌ Error: " + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

async function ui_openDailyCollectionList() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Milk Collection Dashboard";

    content.innerHTML = `<div class="p-20 text-center font-black animate-pulse text-slate-400 uppercase tracking-widest">Fetching Live Records...</div>`;

    try {
        // Data fetch karna
        const { data, error } = await _db
            .from('milk_collection')
            .select('*')
            .order('entry_date', { ascending: false })
            .order('sample_no', { ascending: false });

        if (error) throw error;

        content.innerHTML = `
        <style>
            .filter-card { background: white; border-radius: 25px; padding: 25px; border: 1px solid #e2e8f0; margin-bottom: 30px; }
            .custom-table { border-collapse: separate; border-spacing: 0 10px; width: 100%; }
            .custom-table thead th { 
                background: #4f46e5; color: white; padding: 18px; 
                font-weight: 900; text-transform: uppercase; letter-spacing: 1.5px; font-size: 11px;
            }
            .custom-table thead th:first-child { border-radius: 15px 0 0 15px; }
            .custom-table thead th:last-child { border-radius: 0 15px 15px 0; }
            .record-row { background: white; transition: all 0.2s; box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
            .record-row:hover { transform: scale(1.01); box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
            .record-row td { padding: 15px; border-top: 1px solid #f8fafc; border-bottom: 1px solid #f8fafc; }
            .f-badge { background: #eef2ff; color: #4f46e5; padding: 4px 8px; border-radius: 8px; font-weight: 900; font-size: 10px; border: 1px solid #e0e7ff; }
            .s-badge { background: #ecfdf5; color: #059669; padding: 4px 8px; border-radius: 8px; font-weight: 900; font-size: 10px; border: 1px solid #d1fae5; }
        </style>

        <div class="max-w-7xl mx-auto pb-20 px-4 animate-in fade-in zoom-in-95 duration-500">
            
            <div class="flex justify-between items-end mb-8">
                <div>
                    <h3 class="text-4xl font-black text-slate-900 tracking-tighter uppercase">Collection <span class="text-indigo-600">History</span></h3>
                    <div class="flex items-center gap-2 mt-2">
                        <span class="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px]">Total Entries: ${data.length}</p>
                    </div>
                </div>
                <button onclick="ui_openDailyCollection()" class="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-indigo-700 transition-all">+ Add New Entry</button>
            </div>

            <div class="filter-card grid grid-cols-1 md:grid-cols-4 gap-6 items-end shadow-sm">
                <div>
                    <label class="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Filter by Date</label>
                    <input type="date" id="filter_date" onchange="applyMilkFilters()" class="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl font-bold text-slate-700 outline-none focus:border-indigo-500">
                </div>
                <div>
                    <label class="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Filter by Shift</label>
                    <select id="filter_shift" onchange="applyMilkFilters()" class="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl font-bold text-slate-700 outline-none focus:border-indigo-500">
                        <option value="All">All Shifts</option>
                        <option value="Morning">Morning</option>
                        <option value="Evening">Evening</option>
                    </select>
                </div>
                <div class="md:col-span-2 flex gap-2">
                    <button onclick="applyMilkFilters()" class="flex-1 p-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800">Apply Filter</button>
                    <button onclick="ui_openDailyCollectionList()" class="p-3 bg-slate-100 text-slate-500 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200">Clear</button>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="custom-table">
                    <thead>
                        <tr>
                            <th>Sample/Shift</th>
                            <th>Date</th>
                            <th>Vendor Details</th>
                            <th>Qty (Ltr)</th>
                            <th>Fat/SNF</th>
                            <th>Total Solids</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="collection-table-body">
                        ${renderTableRows(data)}
                    </tbody>
                </table>
            </div>
        </div>
        `;
    } catch (err) {
        alert("Error loading list: " + err.message);
    }
}

// Table Rows Render Function (Alag isliye kiya taaki filter par kaam aaye)
function renderTableRows(records) {
    if (records.length === 0) {
        return `<tr><td colspan="7" class="p-20 text-center font-black text-slate-300 uppercase tracking-widest">No matching records found</td></tr>`;
    }
    return records.map(item => `
        <tr class="record-row">
            <td class="font-black text-slate-900">
                <span class="bg-slate-100 px-3 py-1 rounded-lg">#${item.sample_no}</span>
                <span class="ml-2 text-[10px] text-indigo-500 uppercase font-black">${item.shift}</span>
            </td>
            <td class="text-xs font-bold text-slate-500">${item.entry_date}</td>
            <td>
                <p class="text-sm font-black text-slate-800 uppercase leading-none">${item.vendor_name}</p>
                <p class="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">ID: ${item.vendor_id} | Type: ${item.cattle_type}</p>
            </td>
            <td class="font-black text-indigo-600 text-lg">${item.qty}</td>
            <td>
                <div class="flex gap-1">
                    <span class="f-badge">F: ${item.fat}</span>
                    <span class="s-badge">S: ${item.snf}</span>
                </div>
            </td>
            <td>
                <p class="text-[11px] font-black text-slate-700">F-KG: ${item.fat_kg.toFixed(3)}</p>
                <p class="text-[11px] font-bold text-slate-400">S-KG: ${item.snf_kg.toFixed(3)}</p>
            </td>
            <td>
                <div class="flex gap-2">
                    <button onclick="editMilkRecord(${JSON.stringify(item).replace(/"/g, '&quot;')})" class="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all">✏️</button>
                    <button onclick="deleteMilkRecord(${item.id})" class="w-9 h-9 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

async function applyMilkFilters() {
    const filterDate = document.getElementById('filter_date').value;
    const filterShift = document.getElementById('filter_shift').value;
    const tableBody = document.getElementById('collection-table-body');
    
    tableBody.innerHTML = `<tr><td colspan="7" class="p-10 text-center animate-pulse font-black text-slate-400">FILTERING...</td></tr>`;

    let query = _db.from('milk_collection').select('*');

    if (filterDate) {
        query = query.eq('entry_date', filterDate);
    }
    if (filterShift !== "All") {
        query = query.eq('shift', filterShift);
    }

    const { data, error } = await query.order('sample_no', { ascending: false });

    if (!error) {
        tableBody.innerHTML = renderTableRows(data);
    } else {
        alert("Filter Error: " + error.message);
    }
}

function editMilkRecord(record) {
    // 1. Pehle Manual Entry Form kholo
    ui_openDailyCollection();
    
    // 2. Form ka Title badlo taaki pata chale edit ho raha hai
    document.getElementById('page-title').innerText = "Edit Collection: Sample #" + record.sample_no;

    // 3. Data bharna (Thoda delay taaki HTML load ho jaye)
    setTimeout(() => {
        document.getElementById('m_date').value = record.entry_date;
        document.getElementById('m_shift').value = record.shift;
        document.getElementById('m_sample').value = record.sample_no;
        document.getElementById('m_v_id').value = record.vendor_id;
        document.getElementById('m_v_name').value = record.vendor_name;
        document.getElementById('m_qty').value = record.qty;
        document.getElementById('m_fat').value = record.fat;
        document.getElementById('m_snf').value = record.snf;
        document.getElementById('m_fat_kg').value = record.fat_kg.toFixed(3);
        document.getElementById('m_snf_kg').value = record.snf_kg.toFixed(3);
        document.getElementById('m_cattle').value = record.cattle_type;

        // 4. Save button ko Update button mein badalna
        const saveBtn = document.querySelector('button[onclick="saveDailyMilkEntry()"]');
        if(saveBtn) {
            saveBtn.innerText = "Update & Save Changes";
            saveBtn.style.background = "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"; // Orange color for edit
            saveBtn.setAttribute("onclick", `updateMilkRecord(${record.id})`);
        }

        // 5. Reset button ko Cancel Edit banana
        const resetBtn = document.querySelector('button[onclick="manualResetEntryForm()"]');
        if(resetBtn) {
            resetBtn.innerText = "Cancel Edit";
            resetBtn.setAttribute("onclick", "ui_openDailyCollectionList()");
        }
    }, 150);
}
async function updateMilkRecord(dbId) {
    const btn = document.querySelector('button[onclick^="updateMilkRecord"]');
    
    const updatedData = {
        entry_date: document.getElementById('m_date').value,
        shift: document.getElementById('m_shift').value,
        cattle_type: document.getElementById('m_cattle').value,
        sample_no: parseInt(document.getElementById('m_sample').value),
        vendor_id: document.getElementById('m_v_id').value,
        vendor_name: document.getElementById('m_v_name').value,
        qty: parseFloat(document.getElementById('m_qty').value) || 0,
        fat: parseFloat(document.getElementById('m_fat').value) || 0,
        snf: parseFloat(document.getElementById('m_snf').value) || 0,
        fat_kg: parseFloat(document.getElementById('m_fat_kg').value) || 0,
        snf_kg: parseFloat(document.getElementById('m_snf_kg').value) || 0
    };

    try {
        btn.innerText = "Updating... ⏳";
        btn.disabled = true;

        const { error } = await _db
            .from('milk_collection')
            .update(updatedData)
            .eq('id', dbId);

        if (error) throw error;

        alert("✅ Entry Successfully Updated!");
        ui_openDailyCollectionList(); // List par wapas jao

    } catch (err) {
        alert("❌ Update Fail: " + err.message);
    } finally {
        btn.disabled = false;
        btn.innerText = "Update & Save Changes";
    }
}

async function deleteMilkRecord(id) {
    if (!confirm("Kya aap waqayi is entry ko delete karna chahte hain?")) return;

    try {
        const { error } = await _db
            .from('milk_collection')
            .delete()
            .eq('id', id);

        if (error) throw error;

        alert("Record Successfully Deleted!");
        ui_openDailyCollectionList(); // List refresh karein
    } catch (err) {
        alert("Delete Failed: " + err.message);
    }
}

function ui_openMccCollection() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "MCC Center Collection";

    content.innerHTML = `
    <style>
        .mcc-op-container { background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); min-height: 90vh; padding: 30px; }
        .mcc-entry-card { 
            background: white; border-radius: 40px; padding: 45px; 
            box-shadow: 0 25px 60px rgba(14, 165, 233, 0.1); border: 1px solid #fff;
        }
        .mcc-input-box {
            width: 100%; padding: 15px 20px; border-radius: 20px; border: 2px solid #e0f2fe;
            font-weight: 800; color: #0c4a6e; outline: none; transition: 0.3s; background: #f8fafc;
        }
        .mcc-input-box:focus { border-color: #0ea5e9; background: #fff; box-shadow: 0 10px 20px rgba(14, 165, 233, 0.1); }
        .mcc-label-text { font-size: 10px; font-weight: 900; color: #64748b; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px; display: block; margin-left: 5px; }
        .mcc-read-only { background: #f1f5f9 !important; color: #94a3b8; cursor: not-allowed; }
    </style>

    <div class="mcc-op-container">
        <div class="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700">
            
            <div class="flex justify-between items-center mb-8">
                <div>
                    <h3 class="text-3xl font-black text-slate-900 tracking-tighter uppercase">MCC <span class="text-sky-500">Collection</span></h3>
                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px]">Bulk Chilling Center Entry</p>
                </div>
                <div class="flex gap-3">
                    <button onclick="ui_openOperationPanel()" class="px-6 py-3 bg-white text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-100">⬅ Back</button>
                    <button onclick="ui_openMccCollectionList()" class="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg">📋 View Records</button>
                </div>
            </div>

            <div class="mcc-entry-card">
                <form id="mccCollectionForm">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                        
                        <div>
                            <label class="mcc-label-text">Entry Date</label>
                            <input type="date" id="mcc_date" class="mcc-input-box" value="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div>
                            <label class="mcc-label-text">Shift</label>
                            <select id="mcc_shift" class="mcc-input-box">
                                <option value="Morning">Morning</option>
                                <option value="Evening">Evening</option>
                            </select>
                        </div>
                        <div class="md:col-span-1">
                            <label class="mcc-label-text">MCC ID (Cat-B)</label>
                            <input type="text" id="mcc_v_id" class="mcc-input-box" placeholder="Search ID..." oninput="fetchMccName(this.value)">
                        </div>
                        <div class="md:col-span-1">
                            <label class="mcc-label-text">MCC Name</label>
                            <input type="text" id="mcc_v_name" class="mcc-input-box mcc-read-only" readonly placeholder="Waiting...">
                        </div>

                        <div class="bg-sky-50/50 p-8 rounded-[35px] md:col-span-4 grid grid-cols-1 md:grid-cols-4 gap-6 border border-sky-100">
                            <div>
                                <label class="mcc-label-text text-sky-600">Weight (KG/Ltr)</label>
                                <input type="number" step="0.01" id="mcc_wt" class="mcc-input-box border-sky-100" placeholder="0.00" oninput="calculateMccSolids()">
                            </div>
                            <div>
                                <label class="mcc-label-text text-sky-600">Fat %</label>
                                <input type="number" step="0.1" id="mcc_fat" class="mcc-input-box border-sky-100" placeholder="0.0" oninput="calculateMccSolids()">
                            </div>
                            <div>
                                <label class="mcc-label-text text-sky-600">CLR</label>
                                <input type="number" step="0.1" id="mcc_clr" class="mcc-input-box border-sky-100" placeholder="28.0" oninput="calculateMccSolids()">
                            </div>
                            <div>
                                <label class="mcc-label-text text-sky-600">SNF % (Auto)</label>
                                <input type="text" id="mcc_snf" class="mcc-input-box mcc-read-only font-black text-sky-600" readonly value="0.00">
                            </div>
                        </div>

                        <div class="md:col-span-2">
                            <label class="mcc-label-text">Fat KG (Calculated)</label>
                            <input type="text" id="mcc_fat_kg" class="mcc-input-box mcc-read-only" readonly value="0.000">
                        </div>
                        <div class="md:col-span-2">
                            <label class="mcc-label-text">SNF KG (Calculated)</label>
                            <input type="text" id="mcc_snf_kg" class="mcc-input-box mcc-read-only" readonly value="0.000">
                        </div>

                    </div>

                    <div class="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-slate-50">
                        <p class="text-[9px] font-black text-slate-300 uppercase tracking-[4px]">Bulk Processing Unit</p>
                        <div class="flex gap-4 w-full md:w-auto">
                            <button type="button" onclick="ui_openMccCollection()" class="px-8 py-4 bg-slate-50 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-100 hover:bg-slate-100 flex-1 md:flex-none">Reset</button>
                            <button type="button" onclick="saveMccCollectionEntry()" class="px-16 py-4 bg-sky-500 text-white rounded-2xl font-black text-[11px] uppercase tracking-[2px] shadow-2xl shadow-sky-100 hover:scale-105 transition-all flex-1 md:flex-none">Save Collection</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
    `;
}
// 1. Auto Logic for SNF and Solids
function calculateMccSolids() {
    const wt = parseFloat(document.getElementById('mcc_wt').value) || 0;
    const fat = parseFloat(document.getElementById('mcc_fat').value) || 0;
    const clr = parseFloat(document.getElementById('mcc_clr').value) || 0;

    // SNF Calculation Formula (Standard: CLR/4 + Fat*0.2 + 0.7)
    // Aap ise apne formula ke hisaab se badal sakte hain
    let snf = 0;
    if (clr > 0) {
        snf = (clr / 4) + (fat * 0.2) + 0.7;
    }
    document.getElementById('mcc_snf').value = snf.toFixed(2);

    // Fat KG & SNF KG
    const fatKg = (wt * fat) / 100;
    const snfKg = (wt * snf) / 100;

    document.getElementById('mcc_fat_kg').value = fatKg.toFixed(3);
    document.getElementById('mcc_snf_kg').value = snfKg.toFixed(3);
}

// 2. Fetch MCC Name from Cat-B
async function fetchMccName(vId) {
    if (vId.length < 1) return;
    try {
        const { data } = await _db.from('farmers').select('f_name').eq('f_id', vId).eq('category', 'Cat-B').single();
        document.getElementById('mcc_v_name').value = data ? data.f_name : "Not Found";
    } catch (e) { console.log("error"); }
}

async function ui_openMccCollectionList() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "MCC Collection Dashboard";

    content.innerHTML = `<div class="p-20 text-center font-black animate-pulse text-sky-400 uppercase tracking-widest">Accessing MCC Records...</div>`;

    try {
        const { data, error } = await _db
            .from('mcc_collection')
            .select('*')
            .order('entry_date', { ascending: false });

        if (error) throw error;

        content.innerHTML = `
        <style>
            .mcc-filter-card { background: white; border-radius: 25px; padding: 25px; border: 1px solid #e0f2fe; margin-bottom: 30px; }
            .mcc-table thead th { 
                background: #0ea5e9; color: white; padding: 18px; 
                font-weight: 900; text-transform: uppercase; letter-spacing: 1.5px; font-size: 11px;
            }
            .mcc-table thead th:first-child { border-radius: 15px 0 0 15px; }
            .mcc-table thead th:last-child { border-radius: 0 15px 15px 0; }
            .mcc-row { background: white; transition: 0.2s; border-bottom: 1px solid #f0f9ff; }
            .mcc-row:hover { background: #f0f9ff; }
        </style>

        <div class="max-w-7xl mx-auto pb-20 px-4 animate-in fade-in duration-500">
            
            <div class="flex justify-between items-end mb-8">
                <div>
                    <h3 class="text-4xl font-black text-slate-900 tracking-tighter uppercase">MCC <span class="text-sky-500">Logs</span></h3>
                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px] mt-2 italic">Bulk Chilling Records</p>
                </div>
                <button onclick="ui_openMccCollection()" class="px-8 py-4 bg-sky-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-sky-100 hover:bg-sky-600 transition-all">+ New MCC Entry</button>
            </div>

            <div class="overflow-x-auto rounded-[30px] border border-sky-50 shadow-sm">
                <table class="w-full mcc-table">
                    <thead>
                        <tr>
                            <th class="text-left">Date / Shift</th>
                            <th class="text-left">MCC Details</th>
                            <th class="text-left">Weight</th>
                            <th class="text-left">Quality (F/C/S)</th>
                            <th class="text-left">Total Solids</th>
                            <th class="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.map(item => `
                            <tr class="mcc-row">
                                <td class="p-5 font-black text-slate-700">
                                    <p class="text-xs">${item.entry_date}</p>
                                    <p class="text-[10px] text-sky-500 uppercase">${item.shift}</p>
                                </td>
                                <td class="p-5">
                                    <p class="text-sm font-black text-slate-800 uppercase">${item.mcc_name}</p>
                                    <p class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">ID: ${item.mcc_id}</p>
                                </td>
                                <td class="p-5 font-black text-sky-700 text-lg">${item.weight} <span class="text-[10px]">KG</span></td>
                                <td class="p-5">
                                    <div class="flex flex-wrap gap-1">
                                        <span class="px-2 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded-md font-black text-[9px]">F: ${item.fat}</span>
                                        <span class="px-2 py-1 bg-blue-50 text-blue-600 border border-blue-100 rounded-md font-black text-[9px]">C: ${item.clr}</span>
                                        <span class="px-2 py-1 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-md font-black text-[9px]">S: ${item.snf}</span>
                                    </div>
                                </td>
                                <td class="p-5">
                                    <p class="text-[10px] font-black text-slate-700 uppercase">F-KG: ${item.fat_kg.toFixed(3)}</p>
                                    <p class="text-[10px] font-bold text-slate-400 uppercase">S-KG: ${item.snf_kg.toFixed(3)}</p>
                                </td>
                                <td class="p-5 text-center">
                                    <div class="flex justify-center gap-2">
                                        <button onclick="editMccRecord(${JSON.stringify(item).replace(/"/g, '&quot;')})" class="w-9 h-9 bg-sky-50 text-sky-600 rounded-xl hover:bg-sky-500 hover:text-white transition-all">✏️</button>
                                        <button onclick="deleteMccRecord(${item.id})" class="w-9 h-9 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all">🗑️</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        `;
    } catch (err) { alert(err.message); }
}
// DELETE
async function deleteMccRecord(id) {
    if (!confirm("Confirm Delete MCC Entry?")) return;
    try {
        const { error } = await _db.from('mcc_collection').delete().eq('id', id);
        if (error) throw error;
        ui_openMccCollectionList();
    } catch (err) { alert(err.message); }
}

// EDIT
function editMccRecord(record) {
    ui_openMccCollection();
    document.getElementById('page-title').innerText = "Edit MCC Transaction";
    
    setTimeout(() => {
        document.getElementById('mcc_date').value = record.entry_date;
        document.getElementById('mcc_shift').value = record.shift;
        document.getElementById('mcc_v_id').value = record.mcc_id;
        document.getElementById('mcc_v_name').value = record.mcc_name;
        document.getElementById('mcc_wt').value = record.weight;
        document.getElementById('mcc_fat').value = record.fat;
        document.getElementById('mcc_clr').value = record.clr;
        document.getElementById('mcc_snf').value = record.snf;
        document.getElementById('mcc_fat_kg').value = record.fat_kg.toFixed(3);
        document.getElementById('mcc_snf_kg').value = record.snf_kg.toFixed(3);

        const saveBtn = document.querySelector('button[onclick="saveMccCollectionEntry()"]');
        if(saveBtn) {
            saveBtn.innerText = "Update Transaction";
            saveBtn.style.background = "#f59e0b"; // Orange
            saveBtn.setAttribute("onclick", `updateMccCollectionRecord(${record.id})`);
        }
    }, 150);
}
async function updateMccCollectionRecord(dbId) {
    const btn = document.querySelector('button[onclick^="updateMccCollection"]');
    const updatedData = {
        entry_date: document.getElementById('mcc_date').value,
        shift: document.getElementById('mcc_shift').value,
        mcc_id: document.getElementById('mcc_v_id').value,
        mcc_name: document.getElementById('mcc_v_name').value,
        weight: parseFloat(document.getElementById('mcc_wt').value) || 0,
        fat: parseFloat(document.getElementById('mcc_fat').value) || 0,
        clr: parseFloat(document.getElementById('mcc_clr').value) || 0,
        snf: parseFloat(document.getElementById('mcc_snf').value) || 0,
        fat_kg: parseFloat(document.getElementById('mcc_fat_kg').value) || 0,
        snf_kg: parseFloat(document.getElementById('mcc_snf_kg').value) || 0
    };

    try {
        btn.innerText = "Updating... ⏳";
        const { error } = await _db.from('mcc_collection').update(updatedData).eq('id', dbId);
        if (error) throw error;
        alert("MCC Record Updated!");
        ui_openMccCollectionList();
    } catch (err) { alert(err.message); }
}
async function saveMccCollectionEntry() {
    const btn = document.querySelector('button[onclick="saveMccCollectionEntry()"]');
    
    // 1. Data Object taiyaar karna
    const mccEntryData = {
        entry_date: document.getElementById('mcc_date').value,
        shift: document.getElementById('mcc_shift').value,
        mcc_id: document.getElementById('mcc_v_id').value.trim(),
        mcc_name: document.getElementById('mcc_v_name').value,
        weight: parseFloat(document.getElementById('mcc_wt').value) || 0,
        fat: parseFloat(document.getElementById('mcc_fat').value) || 0,
        clr: parseFloat(document.getElementById('mcc_clr').value) || 0,
        snf: parseFloat(document.getElementById('mcc_snf').value) || 0,
        fat_kg: parseFloat(document.getElementById('mcc_fat_kg').value) || 0,
        snf_kg: parseFloat(document.getElementById('mcc_snf_kg').value) || 0
    };

    // 2. Chota sa Validation
    if (!mccEntryData.mcc_id || mccEntryData.mcc_id === "Not Found") {
        alert("Bhai, pehle sahi MCC ID daalo!");
        return;
    }
    if (mccEntryData.weight <= 0) {
        alert("Weight 0 nahi ho sakta!");
        return;
    }

    try {
        btn.innerText = "Processing... ⏳";
        btn.disabled = true;

        // 3. Supabase mein Insert karna
        const { error } = await _db
            .from('mcc_collection')
            .insert([mccEntryData]);

        if (error) throw error;

        // ✅ Success Logic
        alert("Mubarak ho! " + mccEntryData.mcc_name + " ki entry save ho gayi.");
        
        // Form Reset karna (lekin Date aur Shift wahi rehne dena)
        document.getElementById('mcc_v_id').value = "";
        document.getElementById('mcc_v_name').value = "Waiting...";
        document.getElementById('mcc_wt').value = "";
        document.getElementById('mcc_fat').value = "";
        document.getElementById('mcc_clr').value = "";
        document.getElementById('mcc_snf').value = "0.00";
        document.getElementById('mcc_fat_kg').value = "0.000";
        document.getElementById('mcc_snf_kg').value = "0.000";
        
        // Focus wapas ID par le jao
        document.getElementById('mcc_v_id').focus();

    } catch (err) {
        alert("❌ Error: " + err.message);
    } finally {
        btn.innerText = "Save Collection";
        btn.disabled = false;
    }
}

async function ui_openMccDispatch() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Plant Dispatch Control";

    content.innerHTML = `<div class="p-20 text-center font-black animate-pulse text-emerald-400">LOADING DISPATCH NODE...</div>`;

    try {
        // 1. Cat-B (MCCs) aur Cat-C (Plants) ka data fetch karna dropdowns ke liye
        const { data: mccList } = await _db.from('farmers').select('f_name').eq('category', 'Cat-B');
        const { data: plantList } = await _db.from('farmers').select('f_name').eq('category', 'Cat-C');

        content.innerHTML = `
        <style>
            .dispatch-container { background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%); min-height: 90vh; padding: 30px; }
            .dispatch-card { background: white; border-radius: 40px; padding: 45px; border: 1px solid #d1fae5; box-shadow: 0 25px 50px rgba(6, 78, 59, 0.05); }
            .dis-input { width: 100%; padding: 15px 20px; border-radius: 20px; border: 2px solid #e2e8f0; font-weight: 800; color: #064e3b; outline: none; transition: 0.3s; background: #f8fafc; }
            .dis-input:focus { border-color: #10b981; background: #fff; box-shadow: 0 10px 20px rgba(16, 185, 129, 0.1); }
            .dis-label { font-size: 10px; font-weight: 900; color: #64748b; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px; display: block; margin-left: 5px; }
            .broker-panel { background: #f0fdf4; border: 2px dashed #10b981; border-radius: 25px; padding: 20px; margin-top: 10px; display: none; }
        </style>

        <div class="dispatch-container">
            <div class="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700">
                
<div class="flex justify-between items-center mb-8">
    <div>
        <h3 class="text-3xl font-black text-slate-900 tracking-tighter uppercase">Plant <span class="text-emerald-500">Dispatch</span></h3>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px]">Outward Milk Management</p>
    </div>
    <div class="flex gap-3">
        <button onclick="ui_openOperationPanel()" class="px-6 py-3 bg-white text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-100 shadow-sm hover:bg-slate-50 transition-all">
            ⬅ Hub
        </button>
        <button onclick="ui_openMccDispatchList()" class="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
            📋 View Records
        </button>
    </div>
</div>
                <div class="dispatch-card">
                    <form id="dispatchForm">
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                            
                            <div>
                                <label class="dis-label">Dispatch Date</label>
                                <input type="date" id="d_date" class="dis-input" value="${new Date().toISOString().split('T')[0]}">
                            </div>

                            <div>
                                <label class="dis-label">From (MCC Name)</label>
                                <select id="d_from" class="dis-input">
                                    <option value="">-- Select MCC --</option>
                                    ${mccList.map(m => `<option value="${m.f_name}">${m.f_name}</option>`).join('')}
                                </select>
                            </div>

                            <div>
                                <label class="dis-label">To (Plant Name)</label>
                                <select id="d_plant" class="dis-input">
                                    <option value="">-- Select Plant --</option>
                                    ${plantList.map(p => `<option value="${p.f_name}">${p.f_name}</option>`).join('')}
                                </select>
                            </div>

                            <div>
                                <label class="dis-label">Challan No</label>
                                <input type="text" id="d_challan" class="dis-input" placeholder="Ex: CH-901">
                            </div>

                            <div class="md:col-span-2">
                                <label class="dis-label">Sale Category</label>
                                <select id="d_sale_cat" class="dis-input" onchange="toggleBrokerField(this.value)">
                                    <option value="Direct">Direct Sale</option>
                                    <option value="Broker">Through Broker</option>
                                </select>
                                
                                <div id="broker_box" class="broker-panel animate-in zoom-in-95 mt-4">
                                    <label class="dis-label text-emerald-600">Broker Name / Remarks</label>
                                    <input type="text" id="d_broker_name" class="dis-input border-emerald-200" placeholder="Enter Broker Name">
                                </div>
                            </div>

                            <div class="md:col-span-2 grid grid-cols-3 gap-4 bg-emerald-50/50 p-6 rounded-[30px] border border-emerald-100">
                                <div>
                                    <label class="dis-label">Qty (Ltr)</label>
                                    <input type="number" step="0.01" id="d_qty" class="dis-input" placeholder="0.0">
                                </div>
                                <div>
                                    <label class="dis-label">Fat %</label>
                                    <input type="number" step="0.1" id="d_fat" class="dis-input" placeholder="0.0">
                                </div>
                                <div>
                                    <label class="dis-label">CLR</label>
                                    <input type="number" step="0.1" id="d_clr" class="dis-input" placeholder="28.0">
                                </div>
                            </div>

                        </div>

<div class="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-slate-50">
    <p class="text-[9px] font-black text-slate-300 uppercase tracking-[4px]">Verified Logistics Node</p>
    <div class="flex gap-4 w-full md:w-auto">
        <button type="button" onclick="ui_openMccDispatch()" class="px-8 py-4 bg-rose-50 text-rose-500 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-rose-100 hover:bg-rose-500 hover:text-white transition-all flex-1 md:flex-none">
            Reset Form
        </button>
        <button type="button" onclick="saveDispatchEntry()" class="px-16 py-4 bg-emerald-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-[2px] shadow-2xl shadow-emerald-100 hover:scale-105 transition-all flex-1 md:flex-none">
            Authorize Dispatch
        </button>
    </div>
</div>
                    </form>
                </div>
            </div>
        </div>
        `;
    } catch (err) { alert(err.message); }
}
// 1. Broker box hide/show logic
function toggleBrokerField(val) {
    const box = document.getElementById('broker_box');
    
    // Check karein ki kya 'box' exist karta hai
    if (box) {
        if (val === "Broker") {
            box.style.display = "block";
        } else {
            box.style.display = "none";
            const brokerInput = document.getElementById('d_broker_name');
            if (brokerInput) brokerInput.value = ""; 
        }
    } else {
        console.warn("broker_box abhi load nahi hua hai.");
    }
}
// 2. Save Dispatch Entry
async function saveDispatchEntry() {
    const btn = document.querySelector('button[onclick="saveDispatchEntry()"]');
    
    const qty = parseFloat(document.getElementById('d_qty').value) || 0;
    const fat = parseFloat(document.getElementById('d_fat').value) || 0;
    const clr = parseFloat(document.getElementById('d_clr').value) || 0;
    const snf = (clr / 4) + (fat * 0.2) + 0.7;

    const dispatchData = {
        entry_date: document.getElementById('d_date').value,
        from_mcc: document.getElementById('d_from').value,
        to_plant: document.getElementById('d_plant').value,
        challan_no: document.getElementById('d_challan').value,
        sale_category: document.getElementById('d_sale_cat').value,
        broker_name: document.getElementById('d_broker_name').value,
        qty: qty,
        fat: fat,
        clr: clr,
        snf: parseFloat(snf.toFixed(2)),
        fat_kg: parseFloat(((qty * fat) / 100).toFixed(3)),
        snf_kg: parseFloat(((qty * snf) / 100).toFixed(3))
    };

    if (!dispatchData.from_mcc || !dispatchData.to_plant || qty <= 0) {
        alert("Bhai, MCC, Plant aur Qty bharna zaroori hai!");
        return;
    }

    try {
        btn.innerText = "Authorizing... ⏳";
        btn.disabled = true;

        const { error } = await _db.from('plant_dispatch').insert([dispatchData]);
        if (error) throw error;

        alert("✅ Dispatch Authorized Successfully!");
        ui_openMccDispatch(); // Reset Form

    } catch (err) {
        alert("❌ Error: " + err.message);
    } finally {
        btn.innerText = "Authorize Dispatch";
        btn.disabled = false;
    }
}
async function ui_openMccDispatchList() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Plant Dispatch Logs";

    content.innerHTML = `<div class="p-20 text-center font-black animate-pulse text-emerald-400 uppercase tracking-widest">Fetching Dispatch Records...</div>`;

    try {
        const { data, error } = await _db
            .from('plant_dispatch')
            .select('*')
            .order('entry_date', { ascending: false });

        if (error) throw error;

        content.innerHTML = `
        <style>
            .dis-table thead th { 
                background: #059669; color: white; padding: 18px; 
                font-weight: 900; text-transform: uppercase; letter-spacing: 1.5px; font-size: 11px;
            }
            .dis-table thead th:first-child { border-radius: 15px 0 0 15px; }
            .dis-table thead th:last-child { border-radius: 0 15px 15px 0; }
            .dis-row { background: white; transition: 0.2s; border-bottom: 1px solid #ecfdf5; }
            .dis-row:hover { background: #f0fdf4; }
            .cat-badge { padding: 4px 8px; border-radius: 8px; font-size: 9px; font-weight: 900; text-transform: uppercase; }
        </style>

        <div class="max-w-7xl mx-auto pb-20 px-4 animate-in fade-in duration-500">
            
            <div class="flex justify-between items-end mb-8">
                <div>
                    <h3 class="text-4xl font-black text-slate-900 tracking-tighter uppercase">Dispatch <span class="text-emerald-600">History</span></h3>
                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px] mt-2 italic">Plant Outward Tracking</p>
                </div>
                <button onclick="ui_openMccDispatch()" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all">+ Authorize New</button>
            </div>

            <div class="overflow-x-auto rounded-[30px] border border-emerald-50 shadow-sm">
                <table class="w-full dis-table">
                    <thead>
                        <tr>
                            <th class="text-left">Date / Challan</th>
                            <th class="text-left">From (MCC) → To (Plant)</th>
                            <th class="text-left">Sale Mode</th>
                            <th class="text-left">Qty (Ltr)</th>
                            <th class="text-left">Quality</th>
                            <th class="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.map(item => `
                            <tr class="dis-row">
                                <td class="p-5 font-black">
                                    <p class="text-xs text-slate-700">${item.entry_date}</p>
                                    <p class="text-[10px] text-emerald-600 uppercase">#${item.challan_no || 'N/A'}</p>
                                </td>
                                <td class="p-5">
                                    <p class="text-sm font-black text-slate-800 uppercase">${item.from_mcc} <span class="text-slate-300 mx-1">→</span> ${item.to_plant}</p>
                                </td>
                                <td class="p-5">
                                    <span class="cat-badge ${item.sale_category === 'Direct' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}">
                                        ${item.sale_category}
                                    </span>
                                    ${item.broker_name ? `<p class="text-[9px] font-bold text-slate-400 mt-1 uppercase">${item.broker_name}</p>` : ''}
                                </td>
                                <td class="p-5 font-black text-emerald-700 text-lg">${item.qty}</td>
                                <td class="p-5">
                                    <div class="flex gap-1">
                                        <span class="px-2 py-1 bg-slate-50 text-slate-600 border border-slate-200 rounded font-black text-[9px]">F: ${item.fat}</span>
                                        <span class="px-2 py-1 bg-slate-50 text-slate-600 border border-slate-200 rounded font-black text-[9px]">C: ${item.clr}</span>
                                    </div>
                                </td>
                                <td class="p-5 text-center">
                                    <div class="flex justify-center gap-2">
                                        <button onclick="editDispatchRecord(${JSON.stringify(item).replace(/"/g, '&quot;')})" class="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all">✏️</button>
                                        <button onclick="deleteDispatchRecord(${item.id})" class="w-9 h-9 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all">🗑️</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        `;
    } catch (err) { alert(err.message); }
}

async function deleteDispatchRecord(id) {
    if (!confirm("Confirm Delete Dispatch?")) return;
    try {
        const { error } = await _db.from('plant_dispatch').delete().eq('id', id);
        if (error) throw error;
        ui_openMccDispatchList();
    } catch (err) { alert(err.message); }
}

async function editDispatchRecord(record) {
    console.log("Starting Edit for:", record.challan_no);
    
    // 1. Pehle Form ko load hone ka intezar karein (Very Important)
    await ui_openMccDispatch(); 
    
    document.getElementById('page-title').innerText = "Edit Dispatch Authorisation";
    
    // 2. Thoda sa wait taaki HTML browser mein dikhne lage
    setTimeout(() => {
        try {
            // Check karne ke liye ki kya ab form mil gaya?
            if (!document.getElementById('d_date')) {
                console.error("Form abhi bhi nahi mila! Check ui_openMccDispatch function.");
                return;
            }

            // Data bharna shuru karein
            document.getElementById('d_date').value = record.entry_date;
            document.getElementById('d_from').value = record.from_mcc;
            document.getElementById('d_plant').value = record.to_plant;
            document.getElementById('d_challan').value = record.challan_no || "";
            document.getElementById('d_sale_cat').value = record.sale_category;
            document.getElementById('d_qty').value = record.qty;
            document.getElementById('d_fat').value = record.fat;
            document.getElementById('d_clr').value = record.clr;
            
            if(record.sale_category === "Broker") {
                toggleBrokerField("Broker"); 
                const bName = document.getElementById('d_broker_name');
                if(bName) bName.value = record.broker_name || "";
            }

            // Button badalna
            const saveBtn = document.querySelector('button[onclick="saveDispatchEntry()"]');
            if(saveBtn) {
                saveBtn.innerText = "Update Dispatch";
                saveBtn.style.background = "#f59e0b";
                saveBtn.setAttribute("onclick", `updateDispatchRecord(${record.id})`);
            }

            console.log("Data successfully filled!");

        } catch (err) {
            console.error("Fill error:", err);
        }
    }, 500); // 500ms tak wait karein safe rehne ke liye
}

async function updateDispatchRecord(dbId) {
    const btn = document.querySelector('button[onclick^="updateDispatch"]');
    const updatedData = {
        entry_date: document.getElementById('d_date').value,
        from_mcc: document.getElementById('d_from').value,
        to_plant: document.getElementById('d_plant').value,
        challan_no: document.getElementById('d_challan').value,
        sale_category: document.getElementById('d_sale_cat').value,
        broker_name: document.getElementById('d_broker_name').value,
        qty: parseFloat(document.getElementById('d_qty').value) || 0,
        fat: parseFloat(document.getElementById('d_fat').value) || 0,
        clr: parseFloat(document.getElementById('d_clr').value) || 0
    };

    try {
        btn.innerText = "Saving Changes... ⏳";
        const { error } = await _db.from('plant_dispatch').update(updatedData).eq('id', dbId);
        if (error) throw error;
        alert("Dispatch Updated!");
        ui_openMccDispatchList();
    } catch (err) { alert(err.message); }
}
function ui_openRateMaster() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Rate Chart Configuration";

    content.innerHTML = `
    <style>
        .rate-container { background: linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%); min-height: 90vh; padding: 30px; }
        .rate-card { background: white; border-radius: 35px; padding: 40px; box-shadow: 0 20px 40px rgba(0,0,0,0.05); }
        .config-section { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 25px; padding: 25px; margin-top: 20px; }
        .rate-input { width: 100%; padding: 12px 15px; border-radius: 15px; border: 2px solid #e2e8f0; font-weight: 800; outline: none; transition: 0.3s; }
        .rate-input:focus { border-color: #f59e0b; }
        .rate-label { font-size: 10px; font-weight: 900; color: #64748b; text-transform: uppercase; margin-bottom: 5px; display: block; }
        .highlight-box { background: #fffbeb; border: 1px solid #fef3c7; padding: 15px; border-radius: 20px; }
    </style>

    <div class="rate-container">
        <div class="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div class="flex justify-between items-center mb-8">
    <div>
        <h3 class="text-3xl font-black text-slate-900 tracking-tighter uppercase">Rate <span class="text-amber-600">Master</span></h3>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px]">Set Axis & Pro-Rata Pricing</p>
    </div>
    <div class="flex gap-3">
        <button onclick="ui_openMasterHub()" class="px-6 py-3 bg-white text-slate-400 rounded-2xl font-black text-[10px] uppercase border border-slate-100 shadow-sm hover:bg-slate-50 transition-all">
            ⬅ Hub
        </button>
        <button onclick="ui_openRateMasterList()" class="px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
            📋 View List
        </button>
    </div>
</div>

            <div class="rate-card">
                <form id="rateForm">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div>
                            <label class="rate-label">Effective Date</label>
                            <input type="date" id="r_date" class="rate-input" value="${new Date().toISOString().split('T')[0]}">
                        </div>
                        <div>
                            <label class="rate-label">Vendor ID</label>
                            <input type="text" id="r_v_id" class="rate-input" oninput="fetchVendorForRate(this.value)" placeholder="ID (Optional)">
                        </div>
                        <div>
    <label class="rate-label">Vendor Name</label>
    <input type="text" id="r_v_name" class="rate-input bg-slate-50" readonly placeholder="Auto Name">
</div>
<div>
    <label class="rate-label">Village Name</label>
    <input type="text" id="r_v_village" class="rate-input bg-slate-50" readonly placeholder="Auto Village">
</div>
                        <div>
                            <label class="rate-label">Calculation Type</label>
                            <select id="r_calc_type" class="rate-input" onchange="handleCalcLogic()">
                                <option value="2-Axis">2-Axis (Fat + SNF)</option>
                                <option value="Pro">Pro-Rata (Fat Only)</option>
                            </select>
                        </div>
                        <div>
                            <label class="rate-label">Base Rate (Standard)</label>
                            <input type="number" id="r_base" class="rate-input" placeholder="0.00" oninput="calculateRateLogic()">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="config-section border-t-4 border-t-blue-400">
                            <h4 class="font-black text-blue-600 uppercase text-xs mb-4 italic underline">🐄 Cow Rate Config</h4>
                            <div class="grid grid-cols-2 gap-4 mb-4">
                                <div><label class="rate-label text-[8px]">Fat From-To</label><div class="flex gap-1"><input id="c_f_from" class="rate-input text-xs" placeholder="3.5"><input id="c_f_to" class="rate-input text-xs" placeholder="5.5"></div></div>
                                <div><label class="rate-label text-[8px]">SNF From-To</label><div class="flex gap-1"><input id="c_s_from" class="rate-input text-xs" placeholder="7.5"><input id="c_s_to" class="rate-input text-xs" placeholder="9.5"></div></div>
                            </div>
                            <div class="highlight-box grid grid-cols-2 gap-4">
                                <div><label class="rate-label">Fat KG Rate</label><input id="c_fkg_rate" class="rate-input bg-blue-50" readonly></div>
                                <div><label class="rate-label">SNF KG Rate</label><input id="id_cow_snf_box" class="rate-input bg-blue-50" readonly></div>
                            </div>
                        </div>

                        <div class="config-section border-t-4 border-t-slate-800">
                            <h4 class="font-black text-slate-800 uppercase text-xs mb-4 italic underline">🐃 Buffalo Rate Config</h4>
                            <div class="grid grid-cols-2 gap-4 mb-4">
                                <div><label class="rate-label text-[8px]">Fat From-To</label><div class="flex gap-1"><input id="b_f_from" class="rate-input text-xs" placeholder="6.0"><input id="b_f_to" class="rate-input text-xs" placeholder="12.0"></div></div>
                                <div><label class="rate-label text-[8px]">SNF From-To</label><div class="flex gap-1"><input id="b_s_from" class="rate-input text-xs" placeholder="8.0"><input id="b_s_to" class="rate-input text-xs" placeholder="10.0"></div></div>
                            </div>
                            <div class="highlight-box grid grid-cols-2 gap-4">
                                <div><label class="rate-label">Fat KG Rate</label><input id="b_fkg_rate" class="rate-input bg-slate-100" readonly></div>
                                <div id="buff_snf_section">
                                    <label class="rate-label" id="buff_label_snf">SNF KG Rate</label>
                                    <input id="id_buff_snf_box" class="rate-input bg-slate-100" readonly>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="mt-10 flex justify-end">
                        <button type="button" onclick="saveRateChart()" class="px-12 py-4 bg-amber-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-amber-100">Save Rate Chart</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    `;
}
function handleCalcLogic() {
    const type = document.getElementById('r_calc_type').value;
    const buffLabel = document.getElementById('buff_label_snf');
    
    if (type === "Pro") {
        buffLabel.innerText = "SNF Deduction (Fix)";
    } else {
        buffLabel.innerText = "SNF KG Rate";
    }
    calculateRateLogic();
}

function calculateRateLogic() {
    const base = parseFloat(document.getElementById('r_base').value) || 0;
    const type = document.getElementById('r_calc_type').value;

    // COW Calculations (Fixed as per your formula)
    // Fat KG Rate = rate*52/6.5 | SNF KG Rate = rate*48/9
    const cowFatKg = (base * 52) / 6.5;
    const cowSnfKg = (base * 48) / 9;
    
    document.getElementById('c_fkg_rate').value = cowFatKg.toFixed(2);
    document.getElementById('id_cow_snf_box').value = cowSnfKg.toFixed(2);

    // BUFFALO Calculations
    if (type === "2-Axis") {
        // Buffalo Fat KG = rate*52/6.5 | SNF KG = rate*48/9
        const buffFatKg = (base * 52) / 6.5;
        const buffSnfKg = (base * 48) / 9;
        document.getElementById('b_fkg_rate').value = buffFatKg.toFixed(2);
        document.getElementById('id_buff_snf_box').value = buffSnfKg.toFixed(2);
    } else {
        // PRO Calculations
        // Fat KG = Rate/6.5 * 100 | SNF DED = rate*48/900
        const buffFatKgPro = (base / 6.5) * 100;
        const buffSnfDed = (base * 48) / 900;
        document.getElementById('b_fkg_rate').value = buffFatKgPro.toFixed(2);
        document.getElementById('id_buff_snf_box').value = buffSnfDed.toFixed(2);
    }
}

async function fetchVendorForRate(vId) {
    const nameBox = document.getElementById('r_v_name');
    const villageBox = document.getElementById('r_v_village');
    
    if (!nameBox || !villageBox) return;

    if (!vId || vId.trim() === "") {
        nameBox.value = "General Chart";
        villageBox.value = "All Villages";
        return;
    }

    try {
        // Query mein sirf wahi mangenge jo table mein hai
        // Agar aapne SQL run kar di hai toh 'village' chal jayega
        const { data, error } = await _db
            .from('farmers')
            .select('f_name, village') 
            .eq('f_id', vId.trim())
            .maybeSingle();

        if (error) {
            console.error("Database Query Error:", error);
            nameBox.value = "DB Error";
            return;
        }

        if (data) {
            nameBox.value = data.f_name || "No Name";
            villageBox.value = data.village || "N/A"; // Agar village khali hai toh N/A dikhayega
        } else {
            nameBox.value = "Not Found";
            villageBox.value = "Not Found";
        }

    } catch (err) {
        console.error("System Error:", err);
        nameBox.value = "Error";
    }
}
async function saveRateChart() {
    const btn = document.querySelector('button[onclick="saveRateChart()"]');
    
    // Helper function taaki error na aaye agar ID missing ho
    const getVal = (id) => {
        const el = document.getElementById(id);
        if (!el) {
            console.error("ID nahi mili: " + id);
            return null;
        }
        return el.value;
    };

    // 1. Data Collect karna (Safety ke saath)
const rateData = {
        eff_date: document.getElementById('r_date').value,
        vendor_id: document.getElementById('r_v_id').value.trim() || 'General',
        vendor_name: document.getElementById('r_v_name').value,
        village: document.getElementById('r_v_village').value,
        calc_type: document.getElementById('r_calc_type').value,
        base_rate: parseFloat(document.getElementById('r_base').value) || 0,
        
        // Cow Data & Ranges
        cow_f_from: parseFloat(document.getElementById('c_f_from').value) || 0,
        cow_f_to: parseFloat(document.getElementById('c_f_to').value) || 0,
        cow_s_from: parseFloat(document.getElementById('c_s_from').value) || 0,
        cow_s_to: parseFloat(document.getElementById('c_s_to').value) || 0,
        cow_fat_kg: parseFloat(document.getElementById('c_fkg_rate').value) || 0,
        cow_snf_kg: parseFloat(document.getElementById('id_cow_snf_box').value) || 0,
        
        // Buffalo Data & Ranges
        buff_f_from: parseFloat(document.getElementById('b_f_from').value) || 0,
        buff_f_to: parseFloat(document.getElementById('b_f_to').value) || 0,
        buff_s_from: parseFloat(document.getElementById('b_s_from').value) || 0,
        buff_s_to: parseFloat(document.getElementById('b_s_to').value) || 0,
        buff_fat_kg: parseFloat(document.getElementById('b_fkg_rate').value) || 0,
        buff_snf_val: parseFloat(document.getElementById('id_buff_snf_box').value) || 0 
    };

    // Agar koi zaroori field null hai (ID missing ki wajah se) toh function rok dein
    if (Object.values(rateData).includes(null)) {
        alert("System Error: Kuch Input IDs missing hain. Console (F12) check karein.");
        return;
    }

    if (rateData.base_rate <= 0) {
        alert("Bhai, Base Rate toh daal do!");
        return;
    }

    try {
        btn.innerText = "Saving Rate... ⏳";
        btn.disabled = true;

        const { error } = await _db
            .from('rate_master')
            .insert([rateData]);

        if (error) throw error;

        alert("✅ Rate Chart successfully save ho gaya!");
        ui_openRateMasterList();

    } catch (err) {
        console.error("Save Error:", err);
        alert("❌ Error: " + err.message);
    } finally {
        btn.innerText = "Save Rate Chart";
        btn.disabled = false;
    }
}

async function ui_openRateMasterList() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Rate Chart Management";

    content.innerHTML = `<div class="p-20 text-center font-black animate-pulse text-amber-500">FETCHING RATE CONFIGS...</div>`;

    try {
        const { data, error } = await _db.from('rate_master').select('*').order('eff_date', { ascending: false });
        if (error) throw error;

        content.innerHTML = `
        <div class="max-w-7xl mx-auto pb-20 px-4 animate-in fade-in">
            <div class="flex justify-between items-end mb-8">
                <div>
                    <h3 class="text-3xl font-black text-slate-900 tracking-tighter uppercase">Rate <span class="text-amber-500">Configs</span></h3>
                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px]">Active Price Charts</p>
                </div>
                <div class="flex gap-3">
                    <button onclick="ui_openMasterPanel()" class="px-6 py-3 bg-white text-slate-400 rounded-2xl font-black text-[10px] border border-slate-100">⬅ Back</button>
                    <button onclick="ui_openRateMaster()" class="px-8 py-3 bg-amber-500 text-white rounded-2xl font-black text-[10px] uppercase shadow-lg shadow-amber-100">+ Create New Rate</button>
                </div>
            </div>

            <div class="overflow-x-auto rounded-[30px] border border-amber-50 shadow-sm bg-white">
                <table class="w-full text-left">
                    <thead class="bg-amber-500 text-white text-[10px] uppercase font-black">
                        <tr>
                            <th class="p-5">Effective Date</th>
                            <th class="p-5">Vendor / Type</th>
                            <th class="p-5 text-center">Cow (F/S KG)</th>
                            <th class="p-5 text-center">Buff (F/S KG)</th>
                            <th class="p-5">Base</th>
                            <th class="p-5 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.map(r => `
                            <tr class="border-b border-amber-50 hover:bg-amber-50/30 transition-all">
                                <td class="p-5 font-black text-slate-700 text-xs">${r.eff_date}</td>
                                <td class="p-5">
                                    <p class="text-xs font-black uppercase">${r.vendor_name || 'General'}</p>
                                    <span class="text-[9px] px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full font-bold">${r.calc_type}</span>
                                </td>
                                <td class="p-5 text-center">
                                    <div class="flex flex-col text-[10px] font-black">
                                        <span class="text-blue-600">F: ${r.cow_fat_kg}</span>
                                        <span class="text-indigo-600">S: ${r.cow_snf_kg}</span>
                                    </div>
                                </td>
                                <td class="p-5 text-center">
                                    <div class="flex flex-col text-[10px] font-black">
                                        <span class="text-slate-700">F: ${r.buff_fat_kg}</span>
                                        <span class="text-rose-600">${r.calc_type === 'Pro' ? 'DED' : 'S'}: ${r.buff_snf_val}</span>
                                    </div>
                                </td>
                                <td class="p-5 font-black text-amber-600">₹${r.base_rate}</td>
                                <<td class="p-6 text-center flex gap-2 justify-center">
    <button onclick='editRateRecord(${JSON.stringify(r).replace(/'/g, "&apos;")})' 
            class="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
        ✏️
    </button>
    <button onclick="deleteRate(${r.id})" 
            class="w-10 h-10 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all">
        🗑️
    </button>
</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        `;
    } catch (err) { alert(err.message); }
}

async function deleteRateRecord(id) {
    if(!confirm("Delete this Rate Chart?")) return;
    await _db.from('rate_master').delete().eq('id', id);
    ui_openRateMasterList();
}

async function editRateRecord(record) {
    // 1. Pehle Form kholiye
    ui_openRateMaster();
    document.getElementById('page-title').innerText = "Edit Rate Configuration";

    // 2. Thoda wait taaki HTML load ho jaye
    setTimeout(() => {
        try {
            document.getElementById('c_f_from').value = record.cow_f_from || '';
document.getElementById('c_f_to').value = record.cow_f_to || '';
document.getElementById('c_s_from').value = record.cow_s_from || '';
document.getElementById('c_s_to').value = record.cow_s_to || '';

document.getElementById('b_f_from').value = record.buff_f_from || '';
document.getElementById('b_f_to').value = record.buff_f_to || '';
document.getElementById('b_s_from').value = record.buff_s_from || '';
document.getElementById('b_s_to').value = record.buff_s_to || '';
            // Basic fields fill karna
            document.getElementById('r_date').value = record.eff_date;
            document.getElementById('r_v_id').value = record.vendor_id;
            document.getElementById('r_v_name').value = record.vendor_name;
            
            // 👈 Ye line miss thi, ise ab jodd diya hai
            if(document.getElementById('r_v_village')) {
                document.getElementById('r_v_village').value = record.village || '';
            }

            document.getElementById('r_calc_type').value = record.calc_type;
            document.getElementById('r_base').value = record.base_rate;

            // Logic trigger karein taaki Cow/Buff ke result boxes calculate ho jayein
            handleCalcLogic(); 

            // 3. Save button ko UPDATE mode mein dalna
            const saveBtn = document.querySelector('button[onclick="saveRateChart()"]');
            if(saveBtn) {
                saveBtn.innerText = "Update Rate Changes";
                saveBtn.style.background = "#059669"; 
                saveBtn.setAttribute("onclick", `updateRateRecord(${record.id})`);
            }
            
            console.log("Edit data filled successfully with village!");

        } catch (err) {
            console.error("Edit fill error:", err);
        }
    }, 400);
}

async function updateRateRecord(dbId) {
    const btn = document.querySelector('button[onclick^="updateRateRecord"]');
    
    // Naya data collect karna
const updatedData = {
        eff_date: document.getElementById('r_date').value,
        vendor_id: document.getElementById('r_v_id').value.trim() || 'General',
        vendor_name: document.getElementById('r_v_name').value,
        village: document.getElementById('r_v_village').value,
        calc_type: document.getElementById('r_calc_type').value,
        base_rate: parseFloat(document.getElementById('r_base').value) || 0,

        // Ranges Update
        cow_f_from: parseFloat(document.getElementById('c_f_from').value) || 0,
        cow_f_to: parseFloat(document.getElementById('c_f_to').value) || 0,
        cow_s_from: parseFloat(document.getElementById('c_s_from').value) || 0,
        cow_s_to: parseFloat(document.getElementById('c_s_to').value) || 0,
        buff_f_from: parseFloat(document.getElementById('b_f_from').value) || 0,
        buff_f_to: parseFloat(document.getElementById('b_f_to').value) || 0,
        buff_s_from: parseFloat(document.getElementById('b_s_from').value) || 0,
        buff_s_to: parseFloat(document.getElementById('b_s_to').value) || 0,

        cow_fat_kg: parseFloat(document.getElementById('c_fkg_rate').value) || 0,
        cow_snf_kg: parseFloat(document.getElementById('id_cow_snf_box').value) || 0,
        buff_fat_kg: parseFloat(document.getElementById('b_fkg_rate').value) || 0,
        buff_snf_val: parseFloat(document.getElementById('id_buff_snf_box').value) || 0
    };

    try {
        btn.innerText = "Updating... ⏳";
        btn.disabled = true;

        const { error } = await _db
            .from('rate_master')
            .update(updatedData)
            .eq('id', dbId);

        if (error) throw error;

        alert("✅ Rate Chart Updated Successfully!");
        ui_openRateMasterList(); // Wapas list par jayein

    } catch (err) {
        console.error("Update Error:", err);
        alert("Update Error: " + err.message);
    } finally {
        btn.innerText = "Update Rate Changes"; // Button text wapas set karna
        btn.disabled = false;
    }
}

function ui_openReportHub() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "📊 Reports & Analytics Hub";

    content.innerHTML = `
    <style>
        .report-card { 
            background: white; border-radius: 40px; padding: 30px; border: 1px solid #f1f5f9; 
            transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1); cursor: pointer; text-align: center;
        }
        .report-card:hover { transform: translateY(-10px); box-shadow: 0 25px 50px rgba(0,0,0,0.05); border-color: #6366f1; }
        .rep-icon { width: 70px; height: 70px; margin: 0 auto 20px; border-radius: 25px; display: flex; align-items: center; justify-content: center; font-size: 30px; }
    </style>

    <div class="max-w-6xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-5 duration-700 px-4">
        <div class="mb-12">
            <h3 class="text-3xl font-black text-slate-900 tracking-tighter uppercase">Reporting <span class="text-indigo-600">Center</span></h3>
            <p class="text-[10px] text-slate-400 font-black uppercase tracking-[3px] mt-1">Generate Bills & Statements</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div class="report-card group" onclick="ui_openVendorBillPanel()">
                <div class="rep-icon bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">🧾</div>
                <h4 class="text-sm font-black text-slate-800 uppercase tracking-widest">Vendor Milk Bill</h4>
                <p class="text-[9px] text-slate-400 font-bold mt-2">Individual Farmer Statements</p>
            </div>

            <div class="report-card opacity-50 grayscale cursor-not-allowed">
                <div class="rep-icon bg-slate-100 text-slate-400">📈</div>
                <h4 class="text-sm font-black text-slate-400 uppercase tracking-widest">Payment Summary</h4>
                <p class="text-[9px] text-slate-300 font-bold mt-2">All Vendor Totals</p>
            </div>

            <div class="report-card opacity-50 grayscale cursor-not-allowed">
                <div class="rep-icon bg-slate-100 text-slate-400">⚖️</div>
                <h4 class="text-sm font-black text-slate-400 uppercase tracking-widest">Dispatch Loss</h4>
                <p class="text-[9px] text-slate-300 font-bold mt-2">Collection vs Plant</p>
            </div>

        </div>
    </div>
    `;
}
async function ui_openVendorBillPanel() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Milk Billing Engine";

    // 1. Initial UI with Loader for MCC names
    content.innerHTML = `
    <div class="max-w-6xl mx-auto pb-20 px-4 animate-in fade-in duration-500">
        
        <div class="flex justify-between items-center mb-10">
            <button onclick="ui_openReportHub()" class="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[2px] hover:text-indigo-600 transition-all">
                <span class="text-lg">⬅</span> Back to Reports
            </button>
        </div>

        <div class="bg-white rounded-[45px] p-2 shadow-2xl shadow-slate-200/50 border border-slate-50 relative overflow-hidden">
            <div class="absolute -top-24 -right-24 w-48 h-48 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
            
            <div class="relative p-10 grid grid-cols-1 md:grid-cols-5 gap-6 items-end">
                
                <div class="space-y-2">
                    <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">From Date</label>
                    <input type="date" id="bill_from" class="w-full p-4 bg-slate-50 border-2 border-transparent rounded-[20px] font-bold text-slate-700 outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner">
                </div>

                <div class="space-y-2">
                    <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">To Date</label>
                    <input type="date" id="bill_to" class="w-full p-4 bg-slate-50 border-2 border-transparent rounded-[20px] font-bold text-slate-700 outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner">
                </div>

                <div class="space-y-2">
                    <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">MCC Name (Bulk)</label>
                    <select id="bill_mcc_name" class="w-full p-4 bg-slate-50 border-2 border-transparent rounded-[20px] font-bold text-indigo-900 outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner">
                        <option value="">-- Single Vendor --</option>
                        </select>
                </div>

                <div class="space-y-2">
                    <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Vendor ID</label>
                    <input type="text" id="bill_v_id" oninput="fetchVendorNameForBill(this.value)" 
                           class="w-full p-4 bg-slate-50 border-2 border-transparent rounded-[20px] font-bold text-indigo-900 outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner" 
                           placeholder="ID">
                </div>

                <button id="btn-generate-bill" onclick="generateMilkBill()" 
                        class="w-full p-4 bg-indigo-600 text-white rounded-[20px] font-black uppercase text-[11px] tracking-[2px] shadow-xl shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all flex items-center justify-center gap-2">
                    <span>Generate</span>
                    <span id="bill-loader" class="hidden">⌛</span>
                </button>
            </div>
            
            <div id="bill_vendor_info" class="px-12 pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                Waiting for input...
            </div>
        </div>

        <div id="bill_result_area" class="mt-12 space-y-10"></div>
    </div>
    `;

    // 2. Load MCC names from Cat-A vendors automatically
    loadMCCDropdown();
}

// MCC Dropdown bharna
async function loadMCCDropdown() {
    const dropdown = document.getElementById('bill_mcc_name');
    try {
        const { data, error } = await _db
            .from('farmers')
            .select('mcc_name')
            .eq('category', 'Cat-A')
            .not('mcc_name', 'is', null);

        if (data) {
            // Duplicate names hatana
            const uniqueMCC = [...new Set(data.map(item => item.mcc_name))];
            uniqueMCC.forEach(mcc => {
                const opt = document.createElement('option');
                opt.value = mcc;
                opt.text = mcc;
                dropdown.add(opt);
            });
        }
    } catch (e) { console.error("MCC Load Error:", e); }
}   
async function generateMilkBill() {
    const vId = document.getElementById('bill_v_id').value;
    const mccSelect = document.getElementById('bill_mcc_name').value;
    const sDate = document.getElementById('bill_from').value;
    const eDate = document.getElementById('bill_to').value;
    const btn = document.getElementById('btn-generate-bill');
    const loader = document.getElementById('bill-loader');

    if (!sDate || !eDate) { alert("Bhai, pehle dates toh select kar lo!"); return; }

    btn.disabled = true;
    loader?.classList.remove('hidden');

    try {
        let vendors = [];
        if (mccSelect) {
            const { data } = await _db.from('farmers').select('*').eq('mcc_name', mccSelect).eq('category', 'Cat-A');
            vendors = data || [];
        } else {
            const { data } = await _db.from('farmers').select('*').eq('f_id', vId).maybeSingle();
            if (data) vendors = [data];
        }

        if (vendors.length === 0) { alert("Koi data nahi mila!"); return; }

        // --- NEW TAB PREPARATION ---
        const billWindow = window.open('', '_blank');
        billWindow.document.write('<html><head><title>Krishna Dairy - Print Bills</title>');
        billWindow.document.write(`
            <style>
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f0f2f5; padding: 40px 20px; margin: 0; }
                .no-print-zone { 
                    position: fixed; top: 0; left: 0; right: 0; 
                    background: white; padding: 15px; display: flex; 
                    justify-content: center; gap: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); 
                    z-index: 1000; 
                }
                .btn-print { padding: 12px 30px; background: #1a237e; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; }
                .btn-close { padding: 12px 30px; background: #dc2626; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; }
                
                .bill-container { 
                    background: white; width: 210mm; min-height: 285mm; 
                    margin: 70px auto 30px auto; padding: 50px; 
                    box-shadow: 0 0 30px rgba(0,0,0,0.1); 
                    page-break-after: always; box-sizing: border-box; 
                    border-radius: 4px;
                }
                table { width: 100%; border-collapse: collapse; margin: 25px 0; }
                th { background: #f8fafc; padding: 12px; border-bottom: 2px solid #1a237e; font-size: 11px; text-align: left; }
                td { padding: 10px; border-bottom: 1px solid #f1f5f9; font-size: 11px; }
                
                @media print {
                    body { background: white; padding: 0; margin: 0; }
                    .bill-container { box-shadow: none; margin: 0; border: none; width: 100%; }
                    .no-print-zone { display: none; }
                }
            </style>
        `);
        billWindow.document.write('</head><body>');

        // Toolbar: Print aur Close buttons
        billWindow.document.write(`
            <div class="no-print-zone">
                <button class="btn-print" onclick="window.print()">🖨️ PRINT ALL BILLS</button>
                <button class="btn-close" onclick="window.close()">✖ CLOSE TAB</button>
            </div>
        `);

        // Generate Bills Loop
        for (let vendor of vendors) {
            const [collectionRes, rateRes, dedRes] = await Promise.all([
                _db.from('milk_collection').select('*').eq('vendor_id', vendor.f_id).gte('entry_date', sDate).lte('entry_date', eDate).order('entry_date'),
                _db.from('rate_master').select('*').eq('vendor_id', vendor.f_id).order('eff_date', {ascending: false}).limit(1),
                _db.from('deduction_log').select('*').eq('vendor_id', vendor.f_id).gte('date', sDate).lte('date', eDate)
            ]);

            const collections = collectionRes.data || [];
            const rData = rateRes.data ? rateRes.data[0] : null;
            const deductions = dedRes.data || [];

            let tQty = 0, tAmt = 0, tFatKg = 0, tSnfKg = 0, tComm = 0;
            let rowsHtml = "";

            collections.forEach(item => {
                let rowAmt = 0;
                const fKg = item.fat_kg || 0;
                const sKg = item.snf_kg || 0;
                let usedBase = rData ? rData.base_rate : 0;

                if (rData) {
                    if (item.fat >= rData.cow_f_from && item.fat <= rData.cow_f_to && item.snf >= rData.cow_s_from && item.snf <= rData.cow_s_to) {
                        rowAmt = (fKg * rData.cow_fat_kg) + (sKg * rData.cow_snf_kg);
                    } else if (item.fat >= rData.buff_f_from && item.fat <= rData.buff_f_to && item.snf >= rData.buff_s_from && item.snf <= rData.buff_s_to) {
                        if (rData.calc_type === "Pro") {
                            rowAmt = (fKg * rData.buff_fat_kg) - ((9.0 - item.snf) * ((rData.base_rate * 48) / 900) * item.qty);
                        } else {
                            rowAmt = (fKg * rData.buff_fat_kg) + (sKg * rData.buff_snf_val);
                        }
                    }
                }
                let rowComm = ((fKg * 52 / 6.5) + (sKg * 48 / 9)) * (vendor.vlc_commission || 0);
                tQty += item.qty; tAmt += rowAmt; tFatKg += fKg; tSnfKg += sKg; tComm += rowComm;

                rowsHtml += `<tr><td>${item.entry_date} (${item.shift})</td><td align="center">${item.qty.toFixed(1)}</td><td align="center">${item.fat}/${item.snf}</td><td align="center">${fKg.toFixed(3)}</td><td align="center">${sKg.toFixed(3)}</td><td align="right">₹${rowAmt.toFixed(2)}</td></tr>`;
            });

            let tAdvAmt = 0, tFeedAmt = 0;
            deductions.forEach(d => { if(d.item_name==="Cash Advance") tAdvAmt+=d.amount; else tFeedAmt+=d.amount; });
            const totalDed = tAdvAmt + tFeedAmt;
            const netPay = Math.round(tAmt + tComm - totalDed);

            const billHtml = `
            <div class="bill-container">
                <div style="text-align:center; border-bottom:4px solid #1a237e; padding-bottom:10px;">
                    <h1 style="margin:0; color:#1a237e; font-size:32px; letter-spacing:-1px;">KRISHNA DAIRY TECH</h1>
                    <p style="font-size:11px; font-weight:bold; color:#64748b; text-transform:uppercase; margin-top:5px;">Vendor Payment Statement | Period: ${sDate} to ${eDate}</p>
                </div>
                <div style="display:flex; justify-content:space-between; margin:30px 0; font-size:13px;">
                    <div><b>Vendor:</b> <span style="color:#1a237e;">${vendor.f_name} (${vendor.f_id})</span><br><b>Village:</b> ${vendor.village || 'N/A'}<br><b>MCC:</b> ${vendor.mcc_name || 'N/A'}</div>
                    <div style="text-align:right;"><b>Date:</b> ${new Date().toLocaleDateString()}<br><b>A/c No:</b> ${vendor.acc_no || 'N/A'}<br><b>IFSC:</b> ${vendor.ifsc_code || 'N/A'}</div>
                </div>
                <table>
                    <thead><tr><th>DATE (SHIFT)</th><th align="center">QTY (LTR)</th><th align="center">FAT/SNF</th><th align="center">FAT KG</th><th align="center">SNF KG</th><th align="right">AMOUNT</th></tr></thead>
                    <tbody>${rowsHtml}</tbody>
                    <tfoot style="font-weight:bold; border-top:2px solid #1a237e; background:#f8fafc;">
                        <tr><td style="padding:15px;">TOTAL SUMMARY</td><td align="center">${tQty.toFixed(1)}</td><td></td><td align="center">${tFatKg.toFixed(3)}</td><td align="center">${tSnfKg.toFixed(3)}</td><td align="right">₹${tAmt.toFixed(2)}</td></tr>
                    </tfoot>
                </table>
                <div style="display:flex; justify-content:space-between; margin-top:20px; gap:40px;">
                    <div style="border:1px dashed #cbd5e1; padding:15px; width:50%; border-radius:8px;">
                        <h4 style="margin:0 0 10px 0; color:#dc2626; font-size:12px;">LESS / DEDUCTIONS</h4>
                        <div style="font-size:11px; line-height:1.8;">
                            Cash Advance: ₹${tAdvAmt.toFixed(2)}<br>
                            Feed / Others: ₹${tFeedAmt.toFixed(2)}<hr style="border:0; border-top:1px solid #e2e8f0; margin:8px 0;">
                            <b>Total Deduction: ₹${totalDed.toFixed(2)}</b>
                        </div>
                    </div>
                    <div style="text-align:right; background:#f1f5f9; padding:20px; border-radius:12px; width:45%; border:1px solid #1a237e;">
                        <div style="font-size:13px; color:#64748b;">Milk Value: ₹${tAmt.toFixed(2)}</div>
                        <div style="font-size:13px; color:green;">(+) Comm: ₹${tComm.toFixed(2)}</div>
                        <div style="font-size:13px; color:red;">(-) Ded: ₹${totalDed.toFixed(2)}</div>
                        <div style="font-size:16px; font-weight:bold; color:#1a237e; border-top:1px solid #cbd5e1; margin-top:10px; padding-top:10px;">NET PAYABLE</div>
                        <div style="font-size:32px; font-weight:900; color:#1a237e;">₹${netPay}</div>
                    </div>
                </div>
                <div style="margin-top:60px; display:flex; justify-content:space-between; font-weight:bold; font-size:11px; color:#94a3b8;">
                    <div style="border-top:1px solid #cbd5e1; padding-top:10px; width:180px; text-align:center;">CHECKED BY</div>
                    <div style="border-top:1px solid #cbd5e1; padding-top:10px; width:180px; text-align:center;">AUTHORIZED SIGN</div>
                </div>
<div style="margin-top: 50px; border-top: 1px dashed #cbd5e1; padding-top: 15px; text-align: center;">
                    <p style="margin: 0; font-size: 10px; color: #64748b; font-weight: bold; letter-spacing: 1px; text-transform: uppercase;">
                        This is a Computer Generated Statement - No Signature Required
                    </p>
                    <div style="margin-top: 10px; display: flex; justify-content: center; align-items: center; gap: 10px;">
                        <span style="font-size: 12px; color: #1a237e; font-weight: 900;">KRISHNA DAIRY-TECH PRO</span>
                        <span style="color: #cbd5e1;">|</span>
                        <span style="font-size: 9px; color: #94a3b8; font-weight: bold;">© 2026 ALL RIGHTS RESERVED</span>
                    </div>
                    <p style="margin-top: 5px; font-size: 9px; color: #94a3b8; font-style: italic;">
                        Helping dairies grow with smart automation and precision.
                    </p>
                </div>
            </div>`;
            
            billWindow.document.write(billHtml);
        }

        billWindow.document.write('</body></html>');
        billWindow.document.close();

    } catch (err) {
        alert("Billing Error: " + err.message);
    } finally {
        btn.disabled = false;
        loader?.classList.add('hidden');
    }
}
async function fetchVendorNameForBill(vId) {
    const infoBox = document.getElementById('bill_vendor_info');
    if (!vId) {
        infoBox.innerHTML = '<div class="w-2 h-2 bg-slate-200 rounded-full animate-pulse"></div> Waiting for Vendor ID...';
        return;
    }

    try {
        const { data, error } = await _db.from('farmers').select('f_name, village').eq('f_id', vId).maybeSingle();
        if (data) {
            infoBox.innerHTML = `<div class="w-2 h-2 bg-emerald-500 rounded-full"></div> <span class="text-indigo-600 font-black">Vendor Found:</span> ${data.f_name} | ${data.village}`;
        } else {
            infoBox.innerHTML = '<div class="w-2 h-2 bg-rose-500 rounded-full"></div> <span class="text-rose-500 font-black">Invalid ID</span>';
        }
    } catch (e) {
        console.error(e);
    }
}

async function ui_openDashboard() {
    const content = document.getElementById('content-area');
    document.getElementById('page-title').innerText = "Krishna Dairy Control Center";

    content.innerHTML = `
    <div class="max-w-7xl mx-auto pb-20 px-4 animate-in fade-in duration-700">
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            
            <div class="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 rounded-[35px] shadow-xl shadow-indigo-200 text-white relative overflow-hidden group">
                <div class="absolute -right-4 -bottom-4 text-8xl opacity-10 group-hover:scale-110 transition-transform">🥛</div>
                <p class="text-[10px] font-black uppercase tracking-[3px] opacity-70">Total Milk (Today)</p>
                <h3 id="stat_total_milk" class="text-4xl font-black mt-2">0.0 <span class="text-sm font-bold">Ltr</span></h3>
                <div class="mt-4 flex gap-3 text-[9px] font-black">
                    <span class="bg-white/20 px-2 py-1 rounded-lg">C: <span id="stat_cow_milk">0</span>L</span>
                    <span class="bg-white/20 px-2 py-1 rounded-lg">B: <span id="stat_buff_milk">0</span>L</span>
                </div>
            </div>

            <div class="bg-white p-6 rounded-[35px] shadow-xl shadow-slate-100 border border-slate-50 relative overflow-hidden group">
                <div class="absolute -right-4 -bottom-4 text-8xl text-emerald-50 opacity-40 group-hover:scale-110 transition-transform">💰</div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[3px]">Current Cycle Amt</p>
                <h3 id="stat_total_amt" class="text-4xl font-black text-slate-900 mt-2">₹0</h3>
                <p class="text-[9px] font-bold text-emerald-500 mt-2">● Est. Net Payable after Deds</p>
            </div>

            <div class="bg-white p-6 rounded-[35px] shadow-xl shadow-slate-100 border border-slate-50 relative overflow-hidden group">
                <div class="absolute -right-4 -bottom-4 text-8xl text-amber-50 opacity-40 group-hover:scale-110 transition-transform">📊</div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[3px]">Avg Quality</p>
                <div class="flex items-end gap-2 mt-2">
                    <h3 id="stat_avg_fat" class="text-4xl font-black text-slate-900">0.0</h3>
                    <span class="text-[10px] font-black text-amber-600 mb-2 uppercase">Fat Avg</span>
                </div>
                <p class="text-[9px] font-bold text-slate-400 mt-1">SNF Avg: <span id="stat_avg_snf">0.0</span></p>
            </div>

            <div class="bg-white p-6 rounded-[35px] shadow-xl shadow-slate-100 border border-slate-50 relative overflow-hidden group">
                <div class="absolute -right-4 -bottom-4 text-8xl text-rose-50 opacity-40 group-hover:scale-110 transition-transform">👥</div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[3px]">Active Vendors</p>
                <h3 id="stat_active_farmers" class="text-4xl font-black text-slate-900 mt-2">0</h3>
                <p class="text-[9px] font-bold text-rose-400 mt-2">Total Cat-A & Cat-B</p>
            </div>

        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div class="md:col-span-2 bg-white rounded-[45px] p-8 shadow-xl shadow-slate-100 border border-slate-50">
                <div class="flex justify-between items-center mb-6">
                    <h4 class="text-xs font-black uppercase tracking-[3px] text-slate-900">Recent Collections</h4>
                    <button onclick="ui_openMilkCollection()" class="text-[10px] font-black text-indigo-600 uppercase underline">View All</button>
                </div>
                <div class="overflow-hidden">
                    <table class="w-full text-left text-[11px]">
                        <thead class="text-slate-400 uppercase">
                            <tr>
                                <th class="pb-4">Vendor</th>
                                <th class="pb-4">Qty</th>
                                <th class="pb-4">F/S</th>
                                <th class="pb-4 text-right">Time</th>
                            </tr>
                        </thead>
                        <tbody id="dash_recent_table" class="font-bold text-slate-700 divide-y divide-slate-50">
                            </tbody>
                    </table>
                </div>
            </div>

            <div class="bg-slate-900 rounded-[45px] p-8 text-white relative overflow-hidden">
                <div class="relative z-10">
                    <h4 class="text-xs font-black uppercase tracking-[3px] text-slate-400 mb-6">Van Logistics</h4>
                    <div class="space-y-6" id="dash_van_stats">
                        <div class="flex justify-between items-center">
                            <span class="text-[10px] text-slate-400 uppercase">Total KM Today</span>
                            <span class="font-black" id="dash_total_km">0 KM</span>
                        </div>
                        <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div class="bg-indigo-500 h-full w-[65%]"></div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
    `;

    // Initialize Dashboard Data
    refreshDashboardStats();
}
async function refreshDashboardStats() {
    const today = new Date().toISOString().split('T')[0];

    try {
        // 1. Fetch Today's Milk
        const { data: milkData } = await _db.from('milk_collection').select('*').eq('entry_date', today);
        
        let totalLtr = 0, cowLtr = 0, buffLtr = 0, totalFat = 0, totalSnf = 0;
        
        if (milkData) {
            milkData.forEach(m => {
                totalLtr += m.qty;
                totalFat += m.fat;
                totalSnf += m.snf;
                // Simple logic for cow/buff (You can adjust based on your ID or range)
                if (m.fat < 5.5) cowLtr += m.qty; else buffLtr += m.qty;
            });

            document.getElementById('stat_total_milk').innerText = totalLtr.toFixed(1);
            document.getElementById('stat_cow_milk').innerText = cowLtr.toFixed(1);
            document.getElementById('stat_buff_milk').innerText = buffLtr.toFixed(1);
            document.getElementById('stat_avg_fat').innerText = milkData.length ? (totalFat / milkData.length).toFixed(1) : "0.0";
            document.getElementById('stat_avg_snf').innerText = milkData.length ? (totalSnf / milkData.length).toFixed(1) : "0.0";
        }

        // 2. Load Recent Table
        const { data: recent } = await _db.from('milk_collection').select('*').order('created_at', {ascending: false}).limit(5);
        const tableBody = document.getElementById('dash_recent_table');
        tableBody.innerHTML = recent.map(r => `
            <tr>
                <td class="py-4 uppercase">${r.vendor_id}</td>
                <td class="py-4">${r.qty} L</td>
                <td class="py-4 text-indigo-600">${r.fat}/${r.snf}</td>
                <td class="py-4 text-right text-slate-400">${new Date(r.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
            </tr>
        `).join('');

        // 3. Active Farmers Count
        const { count } = await _db.from('farmers').select('*', { count: 'exact', head: true });
        document.getElementById('stat_active_farmers').innerText = count || 0;

    } catch (err) {
        console.error("Dashboard Load Error:", err);
    }
}