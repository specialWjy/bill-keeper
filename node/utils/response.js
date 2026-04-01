class Response {
  static success(data = null, msg = "success") {
    return {
      code: 200,
      data,
      msg,
    };
  }
  static error(msg = "error", code = 400) {
    return {
      code,
      data: null,
      msg,
    };
  }
  static page(data, total, page, pageSize) {
    return {
      code: 200,
      data: {
        list: data,
        total,
        page,
        pageSize,
      },
      msg: "success",
    };
  }
}

module.exports = Response;
