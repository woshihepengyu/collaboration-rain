package com.oa.rain.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class RainDataDTO {
    private Long id;
    private Long fromEmployeeId;
    private String fromEmployeeName;
    private Long toEmployeeId;
    private String toEmployeeName;
    private String fromDepartment;
    private String toDepartment;
    private String eventType;
    private Double intensity;
    private String description;
    private LocalDateTime eventTime;
}
