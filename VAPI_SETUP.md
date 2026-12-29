# ربط المساعد الصوتي

## 1) متغيرات البيئة (في الاستضافة، لا ترفعها على GitHub)
VAPI_OWNER_SECRET=نص عشوائي طويل
VAPI_CUSTOMER_SECRET=نص عشوائي طويل مختلف
NEXT_PUBLIC_VAPI_PUBLIC_KEY=المفتاح العام من Vapi
NEXT_PUBLIC_VAPI_CUSTOMER_ASSISTANT_ID=معرف مساعد الزبائن

## 2) الأدوات في Vapi (Tools > Function)
Server URL للجميع: https://YOUR-DOMAIN/api/vapi/tools
المصادقة: Header باسم X-Vapi-Secret

للمالك:
- search_products : query (string, اختياري)
- orders_summary : بدون مدخلات
- order_status : orderId (string, مطلوب)

للزبائن (أداة منفصلة بسر الزبون، بنفس الاسم):
- search_products : query (string, اختياري)

## 3) تبويب Reasoner - المالك
استخدم search_products للأسعار والكميات، و orders_summary لعدد الطلبات ومبالغها، و order_status لحالة طلب.
لا تذكر أي رقم لم ترجعه أداة. العملة Pi. أنت للقراءة فقط.

## 3ب) تبويب Reasoner - الزبائن
استخدم search_products للمنتجات والأسعار والتوفر. العملة Pi.
لا تذكر أي معلومة لم ترجعها الأداة. لحالة الطلب وجّه الزبون إلى صفحة "طلباتي".

## تنبيهات
- لا تضع معرف مساعد المالك في الموقع، ولا تربطه برقم هاتف. جرّبه من زر Talk في لوحة Vapi.
- من إعدادات المفتاح العام في Vapi، اقصره على مساعد الزبائن ودومين موقعك.
