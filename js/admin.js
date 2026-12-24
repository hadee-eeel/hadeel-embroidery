const ADMIN_TEXT = {
  ar: {
    tagline: "إدارة المتجر", backToStore: "العودة للمتجر", adminLabel: "لوحة الإدارة",
    loginTitle: "تسجيل الدخول", loginHelp: "أدخلي بريد وكلمة مرور حساب الإدارة للمتابعة.",
    email: "البريد الإلكتروني", password: "كلمة المرور", login: "دخول", loginError: "البريد أو كلمة المرور غير صحيحة.",
    notConfigured: "لم يتم ضبط Supabase بعد. عدّلي ملف js/supabase-config.js.", loadFailed: "تعذر تحميل البيانات من قاعدة البيانات، لذلك تم إيقاف الحفظ لحمايتها. أعيدي تحميل الصفحة.", saveFailed: "تعذر الحفظ في قاعدة البيانات. تأكدي من تسجيل الدخول وصلاحيات Supabase.",
    dashboardTitle: "إدارة المتجر", dashboardSubtitle: "حدّثي الأسعار والمنتجات والفئات وبيانات التواصل.",
    logout: "تسجيل الخروج", localNotice: "التعديلات تُحفظ في قاعدة البيانات وتظهر مباشرة في الموقع لجميع الزوار.",
    settingsLabel: "الإعدادات", settingsTitle: "التواصل وكلمة المرور",
    whatsappNumber: "رقم واتساب (بصيغة دولية)", saveWhatsapp: "حفظ رقم واتساب",
    currentPassword: "كلمة المرور الحالية", newPassword: "كلمة المرور الجديدة",
    confirmPassword: "تأكيد كلمة المرور", changePassword: "تغيير كلمة المرور",
    categoriesLabel: "الفئات", categoriesTitle: "إدارة الفئات", addCategory: "إضافة فئة",
    newCategory: "فئة جديدة", editCategory: "تعديل الفئة", nameAr: "الاسم بالعربية",
    nameEn: "الاسم بالإنجليزية", descriptionAr: "الوصف بالعربية",
    descriptionEn: "الوصف بالإنجليزية", categoryIcon: "رمز الفئة",
    categoryImage: "صورة غلاف الفئة (اختياري)", productsLabel: "المنتجات",
    productsTitle: "إدارة المنتجات والأسعار", addProduct: "إضافة منتج",
    newProduct: "منتج جديد", editProduct: "تعديل المنتج", category: "الفئة",
    price: "السعر بالدينار الجزائري", productImage: "صورة المنتج (اختياري)",
    save: "حفظ", cancel: "إلغاء", edit: "تعديل", delete: "حذف",
    noCategories: "لا توجد فئات بعد. أضيفي فئة للبدء.", noProducts: "لا توجد منتجات في هذه الفئة.",
    categoryRequired: "يرجى إدخال اسم الفئة باللغتين.", productRequired: "يرجى إدخال اسم المنتج باللغتين.",
    selectCategory: "— اختاري فئة —", categorySaved: "تم حفظ الفئة.", productSaved: "تم حفظ المنتج.",
    whatsappSaved: "تم حفظ رقم واتساب.", whatsappInvalid: "أدخلي رقمًا دوليًا صحيحًا (من 8 إلى 15 رقمًا).",
    passwordSaved: "تم تغيير كلمة المرور.", passwordMismatch: "كلمة المرور الحالية غير صحيحة.",
    passwordConfirm: "كلمتا المرور الجديدتان غير متطابقتين.", passwordShort: "كلمة المرور يجب أن تكون 6 أحرف على الأقل.",
    storageError: "تعذر الحفظ. قد تكون مساحة التخزين ممتلئة؛ جربي صورة أصغر أو احذفي بعض الصور.",
    imageError: "تعذرت قراءة الصورة. اختاري ملف صورة صالحًا وحاولي مرة أخرى.",
    deleteCategoryConfirm: "سيؤدي حذف هذه الفئة إلى حذف جميع منتجاتها أيضًا. هل تريدين المتابعة؟",
    deleteProductConfirm: "هل تريد حذف هذا المنتج؟", categoryDeleted: "تم حذف الفئة ومنتجاتها.",
    productDeleted: "تم حذف المنتج.", fileTooLarge: "الصورة كبيرة جدًا بعد ضغطها. اختاري صورة أصغر.",
    priceSuffix: "دج", imagePreview: "معاينة الصورة"
  },
  en: {
    tagline: "Store Admin", backToStore: "Back to store", adminLabel: "Admin panel",
    loginTitle: "Sign in", loginHelp: "Enter the admin email and password to continue.",
    email: "Email", password: "Password", login: "Sign in", loginError: "Incorrect email or password.",
    notConfigured: "Supabase is not configured yet. Edit js/supabase-config.js.", loadFailed: "Could not load data from the database, so saving is disabled to protect it. Reload the page.", saveFailed: "Could not save to the database. Check that you are signed in and the Supabase policies are set.",
    dashboardTitle: "Manage your store", dashboardSubtitle: "Update prices, products, categories, and contact details.",
    logout: "Log out", localNotice: "Changes are saved to the database and appear on the live site for all visitors.",
    settingsLabel: "Settings", settingsTitle: "Contact and password",
    whatsappNumber: "WhatsApp number (international format)", saveWhatsapp: "Save WhatsApp number",
    currentPassword: "Current password", newPassword: "New password",
    confirmPassword: "Confirm password", changePassword: "Change password",
    categoriesLabel: "Categories", categoriesTitle: "Manage categories", addCategory: "Add category",
    newCategory: "New category", editCategory: "Edit category", nameAr: "Arabic name",
    nameEn: "English name", descriptionAr: "Arabic description",
    descriptionEn: "English description", categoryIcon: "Category icon",
    categoryImage: "Category cover image (optional)", productsLabel: "Products",
    productsTitle: "Manage products and prices", addProduct: "Add product",
    newProduct: "New product", editProduct: "Edit product", category: "Category",
    price: "Price in Algerian dinars", productImage: "Product image (optional)",
    save: "Save", cancel: "Cancel", edit: "Edit", delete: "Delete",
    noCategories: "No categories yet. Add one to get started.", noProducts: "No products in this category.",
    categoryRequired: "Enter the category name in both languages.", productRequired: "Enter the product name in both languages.",
    selectCategory: "— Select a category —", categorySaved: "Category saved.", productSaved: "Product saved.",
    whatsappSaved: "WhatsApp number saved.", whatsappInvalid: "Enter a valid international number (8–15 digits).",
    passwordSaved: "Password changed.", passwordMismatch: "The current password is incorrect.",
    passwordConfirm: "The new passwords do not match.", passwordShort: "Password must be at least 6 characters.",
    storageError: "Could not save. Storage may be full; try a smaller image or remove some images.",
    imageError: "Could not read the image. Choose a valid image file and try again.",
    deleteCategoryConfirm: "Deleting this category will also delete all its products. Continue?",
    deleteProductConfirm: "Delete this product?", categoryDeleted: "Category and its products deleted.",
    productDeleted: "Product deleted.", fileTooLarge: "The compressed image is too large. Choose a smaller image.",
    priceSuffix: "DZD", imagePreview: "Image preview"
  }
};

let adminLanguage = localStorage.getItem("lang") === "en" ? "en" : "ar";
let sb = null;
let editingCategoryId = null;
let editingProductId = null;

const byId = id => document.getElementById(id);
const adminT = key => ADMIN_TEXT[adminLanguage][key];

function setAdminLanguage(language) {
  adminLanguage = language;
  localStorage.setItem("lang", language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-copy]").forEach(element => {
    element.textContent = adminT(element.dataset.copy);
  });
  document.querySelectorAll("[data-admin-lang]").forEach(button => {
    button.classList.toggle("active", button.dataset.adminLang === language);
  });
  renderLists();
}

function displayMessage(element, message, isError) {
  element.textContent = message;
  element.classList.toggle("is-error", Boolean(isError));
}

async function saveStoreData() {
  if (!sb) throw new Error("Supabase client is not ready.");
  const { error } = await sb.from("store_data").upsert({
    id: 1,
    data: { categories: CATEGORIES, whatsappNumber: STORE_SETTINGS.whatsappNumber },
    updated_at: new Date().toISOString()
  });
  if (error) throw error;
}

async function commitStore(messageElement, successKey) {
  if (STORE_STATE.source === "error" || STORE_STATE.source === "unconfigured") {
    if (messageElement) displayMessage(messageElement, adminT(STORE_STATE.source === "error" ? "loadFailed" : "notConfigured"), true);
    return;
  }
  try {
    await saveStoreData();
    STORE_STATE.source = "remote";
    if (messageElement) displayMessage(messageElement, adminT(successKey), false);
    renderLists();
  } catch (error) {
    console.error("Could not save store changes.", error);
    if (messageElement) displayMessage(messageElement, adminT("saveFailed"), true);
  }
}

function createActionButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `btn ${className}`;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function addItemImage(container, src, placeholder) {
  if (src) {
    const image = document.createElement("img");
    image.className = "admin-item-image";
    image.src = src;
    image.alt = "";
    container.appendChild(image);
    return;
  }
  const image = document.createElement("div");
  image.className = "admin-item-image admin-item-placeholder";
  image.textContent = placeholder;
  container.appendChild(image);
}

function createEmptyMessage(text) {
  const empty = document.createElement("p");
  empty.className = "admin-empty";
  empty.textContent = text;
  return empty;
}

function renderCategories() {
  const list = byId("categoryList");
  list.replaceChildren();
  if (!CATEGORIES.length) {
    list.appendChild(createEmptyMessage(adminT("noCategories")));
    return;
  }
  CATEGORIES.forEach(category => {
    const item = document.createElement("article");
    item.className = "admin-item";
    addItemImage(item, category.cover, category.icon || "🧶");
    const info = document.createElement("div");
    info.className = "admin-item-info";
    const title = document.createElement("h3");
    title.textContent = `${category.name.ar} / ${category.name.en}`;
    const detail = document.createElement("p");
    detail.textContent = `${category.models.length} · ${adminLanguage === "ar" ? "منتج" : "products"}`;
    info.append(title, detail);
    const actions = document.createElement("div");
    actions.className = "admin-item-actions";
    actions.append(
      createActionButton(adminT("edit"), "btn-outline", () => beginEditCategory(category)),
      createActionButton(adminT("delete"), "btn-outline", () => deleteCategory(category.id))
    );
    item.append(info, actions);
    list.appendChild(item);
  });
}

function renderProducts() {
  const list = byId("productList");
  list.replaceChildren();
  const products = CATEGORIES.flatMap(category =>
    category.models.map(model => ({ category, model }))
  );
  if (!products.length) {
    list.appendChild(createEmptyMessage(adminT("noProducts")));
    return;
  }
  products.forEach(({ category, model }) => {
    const item = document.createElement("article");
    item.className = "admin-item";
    addItemImage(item, model.image, category.icon || "🧶");
    const info = document.createElement("div");
    info.className = "admin-item-info";
    const title = document.createElement("h3");
    title.textContent = `${model.name.ar} / ${model.name.en}`;
    const detail = document.createElement("p");
    detail.textContent = `${category.name[adminLanguage] || category.name.ar} · ${new Intl.NumberFormat(adminLanguage === "ar" ? "ar-DZ" : "en-US").format(model.price)} ${adminT("priceSuffix")}`;
    info.append(title, detail);
    const actions = document.createElement("div");
    actions.className = "admin-item-actions";
    actions.append(
      createActionButton(adminT("edit"), "btn-outline", () => beginEditProduct(category, model)),
      createActionButton(adminT("delete"), "btn-outline", () => deleteProduct(category.id, model.id))
    );
    item.append(info, actions);
    list.appendChild(item);
  });
}

function renderCategoryOptions(selectedId) {
  const select = byId("productCategory");
  select.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = adminT("selectCategory");
  select.appendChild(placeholder);
  CATEGORIES.forEach(category => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name[adminLanguage] || category.name.ar;
    select.appendChild(option);
  });
  if (selectedId) select.value = selectedId;
}

function renderLists() {
  renderCategories();
  renderProducts();
  renderCategoryOptions(editingProductId
    ? CATEGORIES.find(category => category.models.some(model => model.id === editingProductId))?.id
    : undefined);
}

function resetCategoryForm() {
  editingCategoryId = null;
  byId("categoryForm").reset();
  byId("categoryForm").hidden = true;
  byId("categoryImagePreview").replaceChildren();
  displayMessage(byId("categoryMessage"), "", false);
  byId("categoryFormTitle").textContent = adminT("newCategory");
}

function beginEditCategory(category) {
  editingCategoryId = category.id;
  byId("categoryNameAr").value = category.name.ar;
  byId("categoryNameEn").value = category.name.en;
  byId("categoryDescriptionAr").value = category.description.ar;
  byId("categoryDescriptionEn").value = category.description.en;
  byId("categoryIcon").value = category.icon || "";
  byId("categoryImage").value = "";
  showImagePreview(byId("categoryImagePreview"), category.cover);
  byId("categoryFormTitle").textContent = adminT("editCategory");
  byId("categoryForm").hidden = false;
  byId("categoryForm").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetProductForm() {
  editingProductId = null;
  byId("productForm").reset();
  byId("productForm").hidden = true;
  byId("productImagePreview").replaceChildren();
  displayMessage(byId("productMessage"), "", false);
  byId("productFormTitle").textContent = adminT("newProduct");
  renderCategoryOptions();
}

function beginEditProduct(category, model) {
  editingProductId = model.id;
  renderCategoryOptions(category.id);
  byId("productNameAr").value = model.name.ar;
  byId("productNameEn").value = model.name.en;
  byId("productDescriptionAr").value = model.description.ar;
  byId("productDescriptionEn").value = model.description.en;
  byId("productPrice").value = model.price;
  byId("productImage").value = "";
  showImagePreview(byId("productImagePreview"), model.image);
  byId("productFormTitle").textContent = adminT("editProduct");
  byId("productForm").hidden = false;
  byId("productForm").scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteCategory(categoryId) {
  if (!window.confirm(adminT("deleteCategoryConfirm"))) return;
  const index = CATEGORIES.findIndex(category => category.id === categoryId);
  if (index < 0) return;
  if (editingProductId && CATEGORIES[index].models.some(model => model.id === editingProductId)) resetProductForm();
  CATEGORIES.splice(index, 1);
  resetCategoryForm();
  commitStore(byId("settingsMessage"), "categoryDeleted");
}

function deleteProduct(categoryId, productId) {
  if (!window.confirm(adminT("deleteProductConfirm"))) return;
  const category = CATEGORIES.find(item => item.id === categoryId);
  if (!category) return;
  const index = category.models.findIndex(model => model.id === productId);
  if (index < 0) return;
  category.models.splice(index, 1);
  if (editingProductId === productId) resetProductForm();
  commitStore(byId("settingsMessage"), "productDeleted");
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error("Image file could not be read."));
    reader.readAsDataURL(file);
  });
}

async function compressImage(file) {
  const source = await readFileAsDataURL(file);
  const image = new Image();
  image.src = source;
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error("Selected file is not a supported image."));
  });
  const maxDimension = 1100;
  const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Image compression is not available in this browser.");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.8));
  if (!blob) throw new Error("Image compression failed.");

  // رفع الصورة إلى Supabase Storage وإرجاع رابطها العام
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await sb.storage.from("product-images").upload(path, blob, {
    contentType: "image/jpeg", cacheControl: "31536000"
  });
  if (error) throw error;
  return sb.storage.from("product-images").getPublicUrl(path).data.publicUrl;
}

function showImagePreview(container, source) {
  container.replaceChildren();
  if (!source) return;
  const image = document.createElement("img");
  image.src = source;
  image.alt = adminT("imagePreview");
  container.appendChild(image);
}

function previewSelectedFile(input, preview, message) {
  const file = input.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    input.value = "";
    displayMessage(message, adminT("imageError"), true);
    return;
  }
  readFileAsDataURL(file).then(source => showImagePreview(preview, source)).catch(error => {
    console.error("Could not preview selected image.", error);
    displayMessage(message, adminT("imageError"), true);
  });
}

function createId(prefix, text) {
  const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${prefix}-${slug || Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function showDashboard() {
  byId("loginPanel").hidden = true;
  byId("dashboard").hidden = false;
  byId("whatsappNumber").value = STORE_SETTINGS.whatsappNumber;
  renderLists();
}

async function setupAdmin() {
  setAdminLanguage(adminLanguage);
  document.querySelectorAll("[data-admin-lang]").forEach(button => {
    button.addEventListener("click", () => setAdminLanguage(button.dataset.adminLang));
  });

  if (!supabaseConfigured()) {
    displayMessage(byId("loginMessage"), adminT("notConfigured"), true);
  } else {
    sb = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
    const { data } = await sb.auth.getSession();
    if (data.session) showDashboard();
    if (STORE_STATE.source === "error") {
      displayMessage(byId("loginMessage"), adminT("loadFailed"), true);
    }
  }

  byId("loginForm").addEventListener("submit", async event => {
    event.preventDefault();
    if (!sb) {
      displayMessage(byId("loginMessage"), adminT("notConfigured"), true);
      return;
    }
    const { error } = await sb.auth.signInWithPassword({
      email: byId("loginEmail").value.trim(),
      password: byId("loginPassword").value
    });
    if (error) {
      displayMessage(byId("loginMessage"), adminT("loginError"), true);
      return;
    }
    displayMessage(byId("loginMessage"), "", false);
    showDashboard();
  });

  byId("logoutButton").addEventListener("click", async () => {
    if (sb) await sb.auth.signOut();
    byId("dashboard").hidden = true;
    byId("loginPanel").hidden = false;
    byId("loginForm").reset();
  });

  byId("settingsForm").addEventListener("submit", event => {
    event.preventDefault();
    const number = byId("whatsappNumber").value.replace(/\D/g, "");
    if (number.length < 8 || number.length > 15) {
      displayMessage(byId("settingsMessage"), adminT("whatsappInvalid"), true);
      return;
    }
    STORE_SETTINGS.whatsappNumber = number;
    commitStore(byId("settingsMessage"), "whatsappSaved");
  });

  byId("passwordForm").addEventListener("submit", async event => {
    event.preventDefault();
    const nextPassword = byId("newPassword").value;
    if (nextPassword.length < 6) {
      displayMessage(byId("settingsMessage"), adminT("passwordShort"), true);
      return;
    }
    if (nextPassword !== byId("confirmPassword").value) {
      displayMessage(byId("settingsMessage"), adminT("passwordConfirm"), true);
      return;
    }
    const { error } = await sb.auth.updateUser({ password: nextPassword });
    if (error) {
      console.error("Could not update the admin password.", error);
      displayMessage(byId("settingsMessage"), adminT("saveFailed"), true);
      return;
    }
    byId("passwordForm").reset();
    displayMessage(byId("settingsMessage"), adminT("passwordSaved"), false);
  });

  byId("newCategoryButton").addEventListener("click", () => {
    resetCategoryForm();
    byId("categoryForm").hidden = false;
  });
  byId("cancelCategoryButton").addEventListener("click", resetCategoryForm);
  byId("categoryImage").addEventListener("change", () =>
    previewSelectedFile(byId("categoryImage"), byId("categoryImagePreview"), byId("categoryMessage"))
  );
  byId("categoryForm").addEventListener("submit", async event => {
    event.preventDefault();
    const nameAr = byId("categoryNameAr").value.trim();
    const nameEn = byId("categoryNameEn").value.trim();
    if (!nameAr || !nameEn) {
      displayMessage(byId("categoryMessage"), adminT("categoryRequired"), true);
      return;
    }
    const existing = CATEGORIES.find(category => category.id === editingCategoryId);
    let cover = existing?.cover || null;
    try {
      if (byId("categoryImage").files[0]) cover = await compressImage(byId("categoryImage").files[0]);
    } catch (error) {
      console.error("Could not process category image.", error);
      displayMessage(byId("categoryMessage"), adminT("imageError"), true);
      return;
    }
    const category = {
      id: existing?.id || createId("category", nameEn),
      icon: byId("categoryIcon").value.trim() || "🧶",
      cover,
      name: { ar: nameAr, en: nameEn },
      description: {
        ar: byId("categoryDescriptionAr").value.trim(),
        en: byId("categoryDescriptionEn").value.trim()
      },
      models: existing?.models || []
    };
    if (existing) CATEGORIES.splice(CATEGORIES.indexOf(existing), 1, category);
    else CATEGORIES.push(category);
    resetCategoryForm();
    commitStore(byId("settingsMessage"), "categorySaved");
  });

  byId("newProductButton").addEventListener("click", () => {
    resetProductForm();
    if (!CATEGORIES.length) {
      window.alert(adminT("noCategories"));
      return;
    }
    byId("productForm").hidden = false;
  });
  byId("cancelProductButton").addEventListener("click", resetProductForm);
  byId("productImage").addEventListener("change", () =>
    previewSelectedFile(byId("productImage"), byId("productImagePreview"), byId("productMessage"))
  );
  byId("productForm").addEventListener("submit", async event => {
    event.preventDefault();
    const nameAr = byId("productNameAr").value.trim();
    const nameEn = byId("productNameEn").value.trim();
    const category = CATEGORIES.find(item => item.id === byId("productCategory").value);
    const price = Number(byId("productPrice").value);
    if (!nameAr || !nameEn || !category || !Number.isFinite(price) || price < 0) {
      displayMessage(byId("productMessage"), adminT("productRequired"), true);
      return;
    }
    let existing = null;
    let previousCategory = null;
    CATEGORIES.some(item => {
      const found = item.models.find(model => model.id === editingProductId);
      if (found) {
        existing = found;
        previousCategory = item;
        return true;
      }
      return false;
    });
    let image = existing?.image || null;
    try {
      if (byId("productImage").files[0]) image = await compressImage(byId("productImage").files[0]);
    } catch (error) {
      console.error("Could not process product image.", error);
      displayMessage(byId("productMessage"), adminT("imageError"), true);
      return;
    }
    const product = {
      id: existing?.id || createId("product", nameEn),
      name: { ar: nameAr, en: nameEn },
      image,
      price,
      description: {
        ar: byId("productDescriptionAr").value.trim(),
        en: byId("productDescriptionEn").value.trim()
      }
    };
    if (previousCategory) {
      previousCategory.models.splice(previousCategory.models.indexOf(existing), 1);
    }
    category.models.push(product);
    resetProductForm();
    commitStore(byId("settingsMessage"), "productSaved");
  });

  renderLists();
}

document.addEventListener("DOMContentLoaded", () => STORE_READY.then(setupAdmin));
