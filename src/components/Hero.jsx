import { Fragment } from "react";

// Images
import gil from "../assets/gil.jpg";

const Hero = () => {
    return (
        <Fragment>
            <div className="min-h-screen bg-black flex justify-center items-center p-4 md:p-8">
                <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl">

                    {/* القسم الأيسر - النتائج */}
                    <div className="bg-gradient-to-b from-red-800 to-red-600 text-white p-10">
                        <h2 className="text-4xl font-extrabold text-center mb-3 border-b-2 border-white pb-2">
                            نتائج اسموفا جيل
                        </h2>
                        <p className="text-center text-xl font-medium mb-10">
                            في أول أسبوعين من الاستخدام
                        </p>

                        {/* الأسبوع الأول */}
                        <div className="mb-12">
                            <h3 className="text-2xl font-bold text-center mb-6 underline decoration-white">
                                الأسبوع الأول
                            </h3>
                            <div className="flex flex-col gap-5">
                                {[
                                    "تأخير القذف من 15د إلى 20د",
                                    "زيادة الطول من 3 سم الى 4 سم",
                                    "زيادة الانتصاب بنسبة 40% الى %60",
                                ].map((text, i) => (
                                    <div
                                        key={i}
                                        className="bg-white text-black rounded-xl p-5 shadow-lg text-lg font-semibold transition transform hover:scale-105 hover:shadow-2xl"
                                    >
                                        {i + 1} - {text}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* الأسبوع الثاني */}
                        <div>
                            <h3 className="text-2xl font-bold text-center mb-6 underline decoration-white">
                                الأسبوع الثاني
                            </h3>
                            <div className="flex flex-col gap-5">
                                {[
                                    "تأخير القذف من 25د الى 40د",
                                    "زيادة الطول من 5 سم الى 7 سم",
                                    "زيادة الانتصاب بنسبة 70% الى %100",
                                ].map((text, i) => (
                                    <div
                                        key={i}
                                        className="bg-white text-black rounded-xl p-5 shadow-lg text-lg font-semibold transition transform hover:scale-105 hover:shadow-2xl"
                                    >
                                        {i + 1} - {text}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* القسم الأيمن - صورة المنتج */}
                    <div className="relative bg-gray-50 flex flex-col items-center p-8">
                        {/* صورة المنتج */}
                        <div className="relative w-full h-[380px] bg-black rounded-2xl overflow-hidden mb-10 shadow-xl">
                            <img
                                src={gil}
                                alt="Dravon Gel"
                                className="w-full h-full object-cover opacity-80"
                            />
                            {/* النصوص فوق الصورة */}
                            <p className="absolute top-6 right-4 text-red-500 font-extrabold text-2xl drop-shadow-lg">
                                المنتج رقم 1 في العالم
                            </p>
                            <p className="absolute bottom-6 right-4 text-white font-bold text-xl drop-shadow-lg">
                                لعلاج الضعف عند الرجال
                            </p>
                        </div>

                        {/* المميزات */}
                        <div className="flex flex-col gap-6 w-full">
                            {[
                                {
                                    text: "يعطيك إنتصاب صلب كالحديد ويقضي نهائياً على مشكلة الضعف",
                                    bg: "bg-red-700 text-white",
                                },
                                {
                                    text: "يقضي تماماً على سرعة القذف المحرجة لعلاقة أطول و أمتع بين الطرفين",
                                    bg: "bg-white text-red-700",
                                },
                                {
                                    text: "يعمل على زيادة حجم العضو الذكري طولاً و عرضاً حتى تصل إلى درجة المثالية",
                                    bg: "bg-red-700 text-white",
                                },
                                {
                                    text: "يزيد الرغبة الجنسية للرجال ويرفع من الأداء",
                                    bg: "bg-white text-red-700",
                                },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className={`${item.bg} text-center rounded-xl p-5 text-lg font-semibold shadow-md transition hover:scale-105 hover:shadow-xl`}
                                >
                                    {item.text}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    );
};

export default Hero;
