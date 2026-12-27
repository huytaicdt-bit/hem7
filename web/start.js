// Chọn truyện mở sẵn theo link: ?truyen=1 đến ?truyen=6, hoặc ?truyen=goc. Mặc định là truyện mới nhất.
// Trong mã, Ngày Hết Pin (số 6 trên màn hình) là 7, còn bản gốc là 6.
globalThis.H7_START=(m=>!m?7:!m[1]?6:m[1]==='6'?7:+m[1])(/[?&]truyen=(?:0?([1-6])|goc)(?:&|$)/.exec(globalThis.location?.search||''));
