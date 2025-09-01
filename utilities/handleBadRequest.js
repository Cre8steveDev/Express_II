function badProductRequestResponse(res) {
  res.status(400).json({
    error: true,
    message:
      "Please include a valid post body. The data should include properties like: name, price, condition and freeShipping.",
  });
}

export { badProductRequestResponse };
