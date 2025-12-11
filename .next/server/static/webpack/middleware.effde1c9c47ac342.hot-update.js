"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
self["webpackHotUpdate_N_E"]("middleware",{

/***/ "(middleware)/./middleware.ts":
/*!***********************!*\
  !*** ./middleware.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   config: () => (/* binding */ config),\n/* harmony export */   middleware: () => (/* binding */ middleware)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/web/exports/next-response */ \"(middleware)/./node_modules/next/dist/esm/server/web/exports/next-response.js\");\n\nasync function middleware(req) {\n    // For demo purposes, allow all dashboard access without authentication\n    // In production, you would implement proper authentication here\n    const pathname = req.nextUrl.pathname;\n    // Redirect generic /dashboard to candidate dashboard for demo\n    if (pathname === \"/dashboard\") {\n        return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].redirect(new URL(\"/dashboard/candidate\", req.url));\n    }\n    return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].next();\n}\nconst config = {\n    matcher: [\n        \"/dashboard/:path*\"\n    ]\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKG1pZGRsZXdhcmUpLy4vbWlkZGxld2FyZS50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7QUFBMkM7QUFHcEMsZUFBZUMsV0FBV0MsR0FBZ0I7SUFDL0MsdUVBQXVFO0lBQ3ZFLGdFQUFnRTtJQUVoRSxNQUFNQyxXQUFXRCxJQUFJRSxPQUFPLENBQUNELFFBQVE7SUFFckMsOERBQThEO0lBQzlELElBQUlBLGFBQWEsY0FBYztRQUM3QixPQUFPSCxrRkFBWUEsQ0FBQ0ssUUFBUSxDQUFDLElBQUlDLElBQUksd0JBQXdCSixJQUFJSyxHQUFHO0lBQ3RFO0lBRUEsT0FBT1Asa0ZBQVlBLENBQUNRLElBQUk7QUFDMUI7QUFFTyxNQUFNQyxTQUFTO0lBQ3BCQyxTQUFTO1FBQUM7S0FBb0I7QUFDaEMsRUFBRSIsInNvdXJjZXMiOlsid2VicGFjazovL19OX0UvLi9taWRkbGV3YXJlLnRzPzQyMmQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dFJlc3BvbnNlIH0gZnJvbSAnbmV4dC9zZXJ2ZXInO1xuaW1wb3J0IHR5cGUgeyBOZXh0UmVxdWVzdCB9IGZyb20gJ25leHQvc2VydmVyJztcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIG1pZGRsZXdhcmUocmVxOiBOZXh0UmVxdWVzdCkge1xuICAvLyBGb3IgZGVtbyBwdXJwb3NlcywgYWxsb3cgYWxsIGRhc2hib2FyZCBhY2Nlc3Mgd2l0aG91dCBhdXRoZW50aWNhdGlvblxuICAvLyBJbiBwcm9kdWN0aW9uLCB5b3Ugd291bGQgaW1wbGVtZW50IHByb3BlciBhdXRoZW50aWNhdGlvbiBoZXJlXG4gIFxuICBjb25zdCBwYXRobmFtZSA9IHJlcS5uZXh0VXJsLnBhdGhuYW1lO1xuICBcbiAgLy8gUmVkaXJlY3QgZ2VuZXJpYyAvZGFzaGJvYXJkIHRvIGNhbmRpZGF0ZSBkYXNoYm9hcmQgZm9yIGRlbW9cbiAgaWYgKHBhdGhuYW1lID09PSAnL2Rhc2hib2FyZCcpIHtcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLnJlZGlyZWN0KG5ldyBVUkwoJy9kYXNoYm9hcmQvY2FuZGlkYXRlJywgcmVxLnVybCkpO1xuICB9XG5cbiAgcmV0dXJuIE5leHRSZXNwb25zZS5uZXh0KCk7XG59XG5cbmV4cG9ydCBjb25zdCBjb25maWcgPSB7XG4gIG1hdGNoZXI6IFsnL2Rhc2hib2FyZC86cGF0aConXSxcbn07Il0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsIm1pZGRsZXdhcmUiLCJyZXEiLCJwYXRobmFtZSIsIm5leHRVcmwiLCJyZWRpcmVjdCIsIlVSTCIsInVybCIsIm5leHQiLCJjb25maWciLCJtYXRjaGVyIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(middleware)/./middleware.ts\n");

/***/ })

});