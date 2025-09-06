import { useForm, ValidationError } from "@formspree/react";

import doctor from "../assets/gil.jpg";
import anatomy from "../assets/how-work.webp";

// React Toastify
import { toast } from 'react-toastify';

const HowItWorks = () => {
    const [state, handleSubmit] = useForm("xeolvjea");

    if (state.succeeded) {
        return toast.success('تم ارسال الطلب بنجاح');
    }

    return (
        <div className="w-full bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto">

                {/* القسم الأيسر */}
                <div className="bg-gradient-to-b from-red-800 to-red-600 text-white p-10 flex flex-col justify-center">
                    {/* زرار طلب الآن */}
                    <div className="flex justify-center mb-6">
                        <button className="bg-gradient-to-r from-red-700 to-red-500 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:scale-105 transition">
                            ⚡ اطلب الآن
                        </button>
                    </div>

                    <h2 className="text-3xl font-extrabold text-center mb-2">SMOVA MAX GEL</h2>
                    <h3 className="text-2xl font-bold text-center mb-4">
                        كيف يعمل اسموفا جيل
                    </h3>
                    <h4 className="bg-black text-yellow-400 text-center py-2 rounded-md text-xl font-extrabold mb-6">
                        على تقوية الانتصاب
                    </h4>

                    {/* صورة العضو */}
                    <div className="flex justify-center mb-6">
                        <img src={anatomy} alt="Anatomy" className="rounded-xl shadow-lg max-w-xs" />
                    </div>

                    <p className="text-lg leading-relaxed mb-4 text-center">
                        تتوغل مكونات اسموفا جيل داخل البطانة الحساسة للعضو الذكري مما يساعد على
                        زيادة هرمون التستوستيرون وتنشيط الخلايا الداخلية، مما يعطي القوة
                        والقدرة الجنسية الأعلى
                    </p>

                    {/* ملاحظة المنتج */}
                    <div className="bg-white text-red-700 font-bold text-center py-3 px-4 rounded-lg border border-red-500 mb-6">
                        ⚠️ المنتج آمن وصحي على مرضى القلب والضغط والسكر
                    </div>

                    {/* زرار طلب الآن أسفل */}
                    <div className="flex justify-center">
                        <button className="bg-gradient-to-r from-red-700 to-red-500 text-white px-8 py-3 rounded-full font-extrabold shadow-lg hover:scale-105 transition">
                            ⚡ اطلب الآن
                        </button>
                    </div>
                </div>

                {/* القسم الأيمن */}
                <div className="relative bg-gray-100 flex flex-col justify-center items-center p-10">
                    {/* صورة الدكتور */}
                    <div className="relative w-full h-[300px] flex justify-center items-center mb-6">
                        <img
                            src={doctor}
                            alt="Doctor"
                            className="w-full h-full object-cover rounded-2xl shadow-xl"
                        />
                    </div>

                    <h3 className="text-2xl font-extrabold text-red-700 text-center mb-6">
                        ينصح أطباء العالم <br />
                        باستخدام <span className="bg-red-600 text-white px-2 rounded-md">اسموفا جيل</span>
                    </h3>

                    {/* مربعات النصوص */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                        <div className="bg-red-600 text-white text-center py-3 px-4 rounded-lg font-bold">
                            نتيجة فورية وسريعة من أول استخدام
                        </div>
                        <div className="bg-black text-white text-center py-3 px-4 rounded-lg font-bold">
                            لأنه أحدث ما توصل إليه الطب وأثبت قوة فاعليته
                        </div>
                        <div className="bg-black text-white text-center py-3 px-4 rounded-lg font-bold">
                            لأنه يعطيك القوة والقدرة التي تريدها
                        </div>
                        <div className="bg-red-600 text-white text-center py-3 px-4 rounded-lg font-bold">
                            لأنه كورس علاجي نهائي وليس حل مؤقت
                        </div>
                    </div>
                </div>
            </div>

            {/* قسم سياسة الاسترجاع الجديد */}
            <div className="relative bg-gray-100 flex flex-col md:flex-row justify-center items-start gap-10 p-10">
                {/* الفورم */}
                <div className="max-w-lg w-full">
                    <h3 className="text-2xl font-bold text-center mb-8 text-red-800">
                        سياسة الاسترجاع في حالة عدم الرضا عن المنتج
                    </h3>

                    <div className="bg-white text-red-800 p-6 rounded-lg shadow-lg mb-8">
                        <p className="text-lg font-bold mb-4 text-center">
                            معنى استرجاع فعل 4 يوم
                        </p>

                        <p className="text-center mb-6">
                            سجل بياناتك الآن وسوف نقوم بالتواصل<br />
                            معكم بكل التفاصيل قبل الشحن الصحيح
                        </p>

                        <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded-lg">
                            <div className="mb-4">
                                <label className="block text-red-800 font-bold mb-2">الاسم</label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full p-2 border border-red-300 rounded"
                                    placeholder="أدخل اسمك الكامل"
                                />
                                <ValidationError prefix="Name" field="name" errors={state.errors} />
                            </div>

                            <div className="mb-4">
                                <label className="block text-red-800 font-bold mb-2">رقم الهاتف</label>
                                <input
                                    id="phone"
                                    type="number"
                                    name="phone"
                                    required
                                    className="w-full p-2 border border-red-300 rounded"
                                    placeholder="أدخل رقم هاتفك"
                                />
                                <ValidationError prefix="Phone" field="phone" errors={state.errors} />
                            </div>

                            <button className="w-full bg-red-700 text-white py-3 rounded-lg font-bold hover:bg-red-800 transition">
                                اطلب الآن
                            </button>
                        </form>
                    </div>

                    <p className="text-center mt-6 bg-black text-white p-3 rounded-lg">
                        المنتج يصلك في سرية تامة بدون أي إحراج
                    </p>
                </div>

                {/* كارت المنتج */}
                <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
                    {/* الشريط العلوي */}
                    <div className="bg-black text-white py-3 text-center">
                        <h3 className="text-xl font-bold">SMOVA</h3>
                        <p className="text-yellow-400">MAX GEL</p>
                    </div>

                    {/* المحتوى الرئيسي */}
                    <div className="p-6">
                        {/* السعر والكمية */}
                        <div className="bg-white text-red-800 p-4 rounded-lg font-bold">
                            <p className="text-2xl">390</p>
                            <p className="line-through text-gray-500">590 بدلا من</p>
                        </div>

                        {/* صورة المنتج */}
                        <div className="bg-gray-200 h-48 rounded-lg mb-6 flex items-center justify-center">
                            <img
                                src={doctor}
                                alt="Doctor"
                                className="w-full h-full object-fill rounded-2xl shadow-xl"
                            />
                        </div>

                        {/* معلومات السرية */}
                        <div className="text-center mb-6">
                            <p className="text-lg font-bold text-red-800">المنتج يصل في سرية</p>
                            <p className="text-gray-700">تامة بدون أي إحراج</p>
                        </div>

                        {/* زرار الطلب */}
                        <button className="w-full bg-gradient-to-r from-red-700 to-red-500 text-white py-3 rounded-full font-extrabold shadow-lg hover:scale-105 transition">
                            ⚡ اطلب الآن
                        </button>
                    </div>

                    {/* الشريط السفلي */}
                    <div className="bg-gray-800 text-white text-center py-2 text-sm">
                        ضمان الجودة والخصوصية
                    </div>
                </div>
            </div>
            <div className="bg-black text-white py-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-center">

                    {/* الدفع عند الاستلام */}
                    <div className="flex flex-col items-center">
                        <span className="text-lg font-bold bg-red-600 px-3 py-1 rounded-md mb-2">
                            الدفع عند استلام المنتج
                        </span>
                        <p className="text-sm">الشحن مجاني لجميع المحافظات</p>
                    </div>

                    {/* مرخص من وزارة الصحة */}
                    <div className="flex flex-col items-center">
                        <span className="text-2xl mb-2">📝</span>
                        <p className="text-sm">مرخص من وزارة الصحة</p>
                    </div>

                    {/* الشحن مجاني */}
                    <div className="flex flex-col items-center">
                        <span className="text-2xl mb-2">🚚</span>
                        <p className="text-sm">شحن مجاني لجميع المحافظات</p>
                    </div>

                    {/* ضمان الجودة */}
                    <div className="flex flex-col items-center">
                        <span className="text-2xl mb-2">🏆</span>
                        <p className="text-sm">ضمان وصول لأفضل نتيجة</p>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default HowItWorks;