function doPost(e) {

  try {

    const data = JSON.parse(e.postData.contents);

    const ss = SpreadsheetApp.getActiveSpreadsheet();

    let sheet;
    let rowData;


    // Functional Bug
    if (data.bugType === "Functional Bug") {

      sheet = ss.getSheetByName("Functional Bug Sheet");

      rowData = [
        data.screen,
        data.module,
        data.description,
        data.attachment,
        data.url,
        data.severity,
        data.os,
        data.browser
      ];

    }


    // Design Bug
    else if (data.bugType === "Design Bug") {

      sheet = ss.getSheetByName("Design Bug Sheet");

      rowData = [
        data.screen,
        data.module,
        data.description,
        data.attachment,
        data.url,
        data.severity,
        data.os,
        data.browser,
        data.screenSize
      ];

    }


    // Responsive Bug
    else if (data.bugType === "Responsive Bug") {

      sheet = ss.getSheetByName("Responsive Bug Sheet");

      rowData = [
        data.screen,
        data.module,
        data.description,
        data.attachment,
        data.url,
        data.severity,
        data.os,
        data.browser,
        data.screenSize
      ];

    }


    else {
      throw new Error("Invalid Bug Type");
    }


    // Generate Auto Increment ID
    let lastRow = sheet.getLastRow();

    let id = 1;

    if (lastRow > 1) {

      let lastId = sheet.getRange(lastRow, 1).getValue();

      id = Number(lastId) + 1;

    }


    // Add ID as first column
    rowData.unshift(id);


    // Save row
    sheet.appendRow(rowData);



    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        id: id
      }))
      .setMimeType(ContentService.MimeType.JSON);


  } catch (error) {


    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);


  }

}