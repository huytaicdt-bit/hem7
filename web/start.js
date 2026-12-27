// Chọn truyện mở sẵn theo link: ?truyen=1 đến ?truyen=7, hoặc ?truyen=goc. Mặc định là truyện mới nhất.
// Trong mã, bản gốc là 6 nên truyện 6 và 7 trên màn hình là 7 và 8.
globalThis.H7_START=(m=>!m?8:!m[1]?6:m[1]>5?+m[1]+1:+m[1])(/[?&]truyen=(?:0?([1-7])|goc)(?:&|$)/.exec(globalThis.location?.search||''));
