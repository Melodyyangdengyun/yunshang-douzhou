# 云上窦州 · 信宜特色 3D 数字展馆

> 以 Three.js 单文件数字展陈形式，立体呈现广东信宜的非遗工艺、古建山水与地道风物。

## 进入展馆

打开 [index.html](index.html) 进入 21 件展品的总目录。项目通过 HTTP 或 HTTPS 访问时，会自动注册 Service Worker。首次在线打开后，首页、展品页面、公共运行时和 Three.js 资源会进入本地缓存，之后可以更快加载，已缓存页面在暂时断网时仍可访问。

## 展品目录

### 非遗工艺

| 编号 | 展品 | 状态 |
| --- | --- | --- |
| 01 | [榄雕《仙舟悟道》](01_landiao/olive_carving_v1.html) | 已完成 |
| 02 | [南玉七层镂空宝塔](02_yudiao/yudiao_V1.html) | 已完成 |
| 03 | [禅意镂空竹编灯笼](03_zhubian/zhubian_V1.html) | 已完成 |
| 04 | [镇隆飘色](04_piaose/piaose_V1.html) | 已完成 |
| 16 | [六双花灯](16_liushuang_huadeng/V1.txt) | 设计说明 |

### 古建山水

| 编号 | 展品 | 状态 |
| --- | --- | --- |
| 05 | [窦州古城](05_douzhou_gucheng/douzhou_gucheng_V1.html) | 已完成 |
| 06 | [大雾岭云海](06_dawuling/dawuling_V1.html) | 已完成 |
| 07 | [信宜天马山](07_tianmashan/tianmashan_V1.html) | 已完成 |
| 08 | [钱排李花谷](08_lihuagu/lihuagu_V1.html) | 已完成 |
| 13 | [氹仔鱼](13_dangzaiyu/dangzaiyu_V1.html) | 已完成 |
| 17 | [马安竹海](17_maan_zhuhai/V1.txt) | 设计说明 |
| 18 | [石根山](18_shigenshan/V1.txt) | 设计说明 |
| 19 | [西江温泉](19_xijiang_wenquan/V1.txt) | 设计说明 |

### 地道风物

| 编号 | 展品 | 状态 |
| --- | --- | --- |
| 09 | [信宜三华李](09_sanhuali/sanhuali_V1.html) | 已完成 |
| 10 | [信宜怀乡鸡](10_huaixiangji/huaixiangji_V1.html) | 已完成 |
| 11 | [信宜捞粉](11_laofen/laofen_V1.html) | 已完成 |
| 12 | [信宜柴枪粉](12_chaiqiangfen/chaiqiangfen_V1.html) | 已完成 |
| 14 | [信宜大成山楂](14_dacheng_shanzha/dacheng_shanzha_V1.html) | 已完成 |
| 15 | [信宜合水排粉](15_heshui_paifen/heshui_paifen_V1.html) | 已完成 |
| 20 | [寿桃籺](20_shoutaoci/V1.txt) | 设计说明 |
| 21 | [簸箕炊](21_bojichui/V1.txt) | 设计说明 |

## 公共运行层

- [runtime/museum-runtime.js](runtime/museum-runtime.js) 统一管理 Three.js 渲染循环、窗口尺寸、页面可见性和资源释放。
- [runtime/museum-common.css](runtime/museum-common.css) 提供所有展品页共用的基础规则。场景专属的颜色、布局和控件样式仍保留在各自 HTML 中。
- [runtime/pwa.js](runtime/pwa.js) 注册 Service Worker，并处理浏览器的“安装到桌面”提示。
- [sw.js](sw.js) 预缓存展馆页面、设计说明、公共运行层和 Three.js CDN 资源。

## 本地运行

```powershell
py -m http.server 4173
```

然后访问 `http://localhost:4173/index.html`。直接双击 HTML 使用 `file://` 打开时，浏览器不会启用 Service Worker。
